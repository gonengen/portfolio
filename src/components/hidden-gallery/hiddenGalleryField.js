export const dotStep = 2.5

const sampleSize = 72
const baseDensity = .26
const radii = Float32Array.from({ length: 256 }, (_, density) =>
  dotStep * .47 * (baseDensity + (1 - baseDensity) * density / 255) ** .64
)

export function createField(width, height, count) {
  const columns = Math.max(0, Math.ceil(width / dotStep - .5))
  const rows = Math.max(0, Math.ceil(height / dotStep - .5))
  const tiles = new Uint8Array(columns * rows)
  const samples = new Int16Array(tiles.length).fill(-1)
  if (!width || !height) return { columns, rows, tiles, samples }

  // Distribute all works across edge-to-edge rows of nearly square tiles.
  const rowCount = Math.max(1, Math.min(count, Math.round(Math.sqrt(count * height / width))))
  const tileHeight = height / rowCount
  const sampleEdge = (position) => Math.ceil(position / dotStep - .5)
  let tile = 0

  for (let row = 0; row < rowCount; row++) {
    const tileColumns = Math.floor(count / rowCount) + Number(row < count % rowCount)
    const tileWidth = width / tileColumns
    const side = Math.min(tileWidth, tileHeight)
    const top = row * tileHeight
    const sourceY = top + (tileHeight - side) / 2
    for (let column = 0; column < tileColumns; column++, tile++) {
      const left = column * tileWidth
      const sourceX = left + (tileWidth - side) / 2
      for (let y = sampleEdge(top); y < sampleEdge((row + 1) * tileHeight); y++) {
        const v = ((y + .5) * dotStep - sourceY) / side
        for (let x = sampleEdge(left); x < sampleEdge((column + 1) * tileWidth); x++) {
          const u = ((x + .5) * dotStep - sourceX) / side
          const index = y * columns + x
          tiles[index] = tile
          if (u >= 0 && u < 1 && v >= 0 && v < 1) {
            samples[index] = Math.floor(v * sampleSize) * sampleSize + Math.floor(u * sampleSize)
          }
        }
      }
    }
  }
  return { columns, rows, tiles, samples }
}

function smooth(t) {
  const value = Math.max(0, Math.min(1, t))
  return value * value * (3 - 2 * value)
}

export function drawReveal(context, field, maps, order, x, y, reveal, phase, energy, opacity, reduced) {
  const { radius, magnification, ripple: rippleAmplitude, dotLimit } = reveal
  const levels = 32
  const paths = Array.from({ length: levels + 1 }, () => new Path2D())
  const left = Math.max(0, Math.ceil((x - radius) / dotStep - .5))
  const right = Math.min(field.columns, Math.ceil((x + radius) / dotStep - .5))
  const top = Math.max(0, Math.ceil((y - radius) / dotStep - .5))
  const bottom = Math.min(field.rows, Math.ceil((y + radius) / dotStep - .5))
  const drift = reduced ? 0 : phase * .8

  for (let row = top; row < bottom; row++) {
    for (let column = left; column < right; column++) {
      const px = (column + .5) * dotStep
      const py = (row + .5) * dotStep
      const dx = px - x
      const dy = py - y
      const distance = Math.hypot(dx, dy) / radius
      if (distance >= 1) continue

      // Feather almost the entire reveal, with a gently irregular silhouette.
      const angle = Math.atan2(dy, dx)
      const reach = .96 + .105 * Math.cos(angle * 3 + drift) + .075 * Math.sin(angle * 2 - drift * .75)
      const feather = 1 - smooth((distance / reach - .09) / .91)
      const edge = 1 - smooth((distance - .58) / .42)
      const level = Math.round(feather * edge * levels)
      if (!level) continue

      const index = row * field.columns + column
      const base = radii[maps[order[field.tiles[index]]][field.samples[index]] ?? 0]
      const ripple = reduced ? 0 : Math.sin((distance * 1.42 - phase * 2.15) * Math.PI * 2)
      const enlargement = reduced ? 1 : 1 + magnification * (1 - smooth(distance)) + rippleAmplitude * energy * Math.sin(Math.PI * distance) * ripple
      const dot = Math.min(dotStep * dotLimit, base * enlargement)
      paths[level].moveTo(px + dot, py)
      paths[level].arc(px, py, dot, 0, Math.PI * 2)
    }
  }
  for (let level = 1; level <= levels; level++) {
    context.globalAlpha = opacity * level / levels
    context.fill(paths[level])
  }
  context.globalAlpha = 1
}
