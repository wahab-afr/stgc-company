import { promises as fs } from "node:fs"
import path from "node:path"
import { isDeepStrictEqual } from "node:util"
import { unstable_cache, updateTag } from "next/cache"
import { cache } from "react"
import defaults from "./default-content.json"
import old from "./old-content.json"
import { defaultPage, type PageText, type TextKey } from "./page-text"
import { dataDir, readRecord, supabase, supabaseUrl, useOnline, useSupabase, writeRecord } from "./store"
import type { Content } from "./types"

export const uploadDir = path.join(dataDir, "uploads")

// Photos go to ImageKit when its private key is set
const imagekitKey = process.env.IMAGEKIT_PRIVATE_KEY

const read = () => readRecord<Content>(1)
// Visitors get a remembered copy, so pages do not wait for the online database. Saving refreshes it at once.
const remembered = useOnline ? unstable_cache(read, ["website-content"], { tags: ["website-content"], revalidate: 600 }) : read

const version = 3

// Version 3: headings use sentence case. Only headings that still have the old standard text are changed.
const recased: Partial<Record<TextKey, string>> = {
  processEyebrow: "How We Work",
  processTitle: "Our Proven Process",
  testimonialsTitle: "What Our Clients Say",
  faqTitle: "Common Questions",
  contactEyebrow: "Contact Us",
  contactTitle: "Get in Touch",
}
const recasedSteps = ["Consultation & Site Visit", "Planning & Approval"]

function sentenceCase(page: PageText): PageText {
  const changed = (Object.keys(recased) as TextKey[]).filter((key) => page[key] === recased[key])
  return {
    ...page,
    ...Object.fromEntries(changed.map((key) => [key, defaultPage[key]])),
    steps: page.steps.map((s) => (recasedSteps.includes(s.title) ? { ...s, title: s.title[0] + s.title.slice(1).toLowerCase() } : s)),
  }
}

/**
 * Content saved before the company profile was added still holds the old texts and stock photos.
 * Everything that was never edited in the dashboard gets the profile version; edited texts stay as they are.
 */
function upgrade(saved: Content): Content {
  const now = defaults as unknown as Content
  const before = old as unknown as Content
  const pick = <T extends object>(mine: T, was: T, next: T): T => ({
    ...mine,
    ...Object.fromEntries(Object.entries(next).filter(([k]) => !(k in mine) || isDeepStrictEqual(mine[k as keyof T], was[k as keyof T]))),
  })
  const list = <K extends "services" | "projects" | "faqs">(key: K) => (isDeepStrictEqual(saved[key], before[key]) ? now[key] : saved[key])
  return {
    ...saved,
    settings: pick(saved.settings, before.settings, now.settings),
    page: pick(saved.page ?? before.page, before.page, defaultPage),
    services: list("services"),
    projects: list("projects"),
    faqs: list("faqs"),
  }
}

const complete = (saved: Content | null): Content => {
  if (!saved) return { ...(defaults as unknown as Content), page: defaultPage }
  const from = saved.version ?? 1
  const content = from < 2 ? upgrade(saved) : saved
  const page = { ...defaultPage, ...content.page }
  return { ...content, page: from < 3 ? sentenceCase(page) : page }
}

export const getContent = cache(async () => complete(await remembered()))
/** Straight from the database: use this before changing and saving. */
export const getFreshContent = async () => complete(await read())
export async function saveContent(content: Content) {
  await writeRecord(1, { ...content, version })
  if (useOnline) updateTag("website-content")
}

function imageType(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" }
  if (b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return { ext: "png", mime: "image/png" }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" }
  return null
}

export async function saveImage(upload: File): Promise<string> {
  if (!imagekitKey && !useSupabase && process.env.VERCEL) throw new Error("Photos are not set up. Add IMAGEKIT_PRIVATE_KEY in Vercel.")
  if (upload.size > 4_000_000) throw new Error("Image is too large (max 4 MB).")
  const bytes = Buffer.from(await upload.arrayBuffer())
  const type = imageType(bytes)
  if (!type) throw new Error("Only JPG, PNG or WebP images are allowed.")
  const name = `${crypto.randomUUID()}.${type.ext}`
  if (imagekitKey) {
    const form = new FormData()
    form.set("file", new Blob([new Uint8Array(bytes)], { type: type.mime }), name)
    form.set("fileName", name)
    form.set("folder", "/stgc")
    const res = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: `Basic ${Buffer.from(`${imagekitKey}:`).toString("base64")}` },
      body: form,
    })
    if (!res.ok) throw new Error(`Could not upload the image to ImageKit (${res.status})`)
    return (await res.json()).url
  }
  if (useSupabase) {
    const res = await supabase(`/storage/v1/object/uploads/${name}`, {
      method: "POST",
      headers: { "Content-Type": type.mime },
      body: new Uint8Array(bytes),
    })
    if (!res.ok) throw new Error(`Could not upload the image (${res.status})`)
    return `${supabaseUrl}/storage/v1/object/public/uploads/${name}`
  }
  await fs.mkdir(uploadDir, { recursive: true })
  await fs.writeFile(path.join(uploadDir, name), bytes)
  return `/uploads/${name}`
}
