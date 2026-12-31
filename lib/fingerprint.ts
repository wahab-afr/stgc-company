import { createHash } from "node:crypto"

const sorted = (_: string, value: unknown) =>
  value && typeof value === "object" && !Array.isArray(value) ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : 1))) : value

/** Server only. A short code for saved data. It changes when the data changes, whatever the order of its keys. */
export const fingerprint = (data: unknown) => createHash("sha256").update(JSON.stringify(data, sorted) ?? "").digest("hex").slice(0, 32)

/** Refuses to save over something that was changed after this form was opened. */
export function assertUnchanged(form: FormData, saved: unknown) {
  if (form.get("base") !== fingerprint(saved)) {
    throw new Error("Not saved: this was changed in another tab or by someone else after you opened it. Copy your changes, reload this page and add them again.")
  }
}
