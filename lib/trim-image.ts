// Browser only. Cuts the empty space around a stamp or signature, so its size on paper is the size of the ink.
export async function trimImage(src: string): Promise<string> {
  if (!src) return src
  try {
    const image = new Image()
    image.src = src
    await image.decode()
    const { naturalWidth: width, naturalHeight: height } = image
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d", { willReadFrequently: true })!
    context.drawImage(image, 0, 0)
    const { data } = context.getImageData(0, 0, width, height)
    // brightness as seen on white paper
    const light = (x: number, y: number) => {
      const i = (y * width + x) * 4
      const alpha = data[i + 3] / 255
      return (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) * alpha + 255 * (1 - alpha)
    }
    // the usual brightness along the edges is the paper; ink is clearly darker
    const edge: number[] = []
    for (let x = 0; x < width; x++) edge.push(light(x, 0), light(x, height - 1))
    for (let y = 0; y < height; y++) edge.push(light(0, y), light(width - 1, y))
    const paper = edge.sort((a, b) => a - b)[edge.length >> 1]
    const columns = new Array<number>(width).fill(0)
    const rows = new Array<number>(height).fill(0)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (light(x, y) < paper - 50) {
          columns[x]++
          rows[y]++
        }
      }
    }
    const ink = (count: number) => count >= 2 // one dark pixel is only dust
    const left = columns.findIndex(ink)
    const top = rows.findIndex(ink)
    if (left < 0 || top < 0) return src
    const pad = 3
    const x = Math.max(0, left - pad)
    const y = Math.max(0, top - pad)
    const w = Math.min(width, columns.findLastIndex(ink) + 1 + pad) - x
    const h = Math.min(height, rows.findLastIndex(ink) + 1 + pad) - y
    const result = document.createElement("canvas")
    result.width = w
    result.height = h
    result.getContext("2d")!.drawImage(canvas, x, y, w, h, 0, 0, w, h)
    return result.toDataURL("image/png")
  } catch {
    return src
  }
}
