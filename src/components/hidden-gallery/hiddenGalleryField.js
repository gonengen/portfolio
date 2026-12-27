export const dotStep = 2.5

const minSourceOpacity = .3
const radii = Float32Array.from({ length: 256 }, (_, density) =>
  dotStep * (.22 + .22 * density / 255)
)

export function createField(width, height, artwork, focus) {
  const columns = Math.max(0, Math.ceil(width / dotStep - .5))
  const rows = Math.max(0, Math.ceil(height / dotStep - .5))
  const samples = new Uint8Array(columns * rows)
  // The quarter points identify the left or right square of a paired composition.
  const paired = focus === .25 || focus === .75
  const sourceWidth = paired ? Math.floor(artwork.width / 2) : artwork.width
  const sourceLeft = focus === .75 ? artwork.width - sourceWidth : 0
  const scale = Math.max(width / sourceWidth, height / artwork.height)
  const drawnWidth = sourceWidth * scale
  const drawnHeight = artwork.height * scale
  const left = (width - drawnWidth) / 2
  const top = (height - drawnHeight) / 2
  const sourceColumns = Array.from({ length: columns }, (_, x) =>
    sourceLeft + Math.min(sourceWidth - 1, Math.floor(((x + .5) * dotStep - left) / scale))
  )
  for (let y = 0; y < rows; y++) {
    const sourceY = Math.min(artwork.height - 1, Math.floor(((y + .5) * dotStep - top) / scale))
    for (let x = 0; x < columns; x++) {
      samples[y * columns + x] = artwork.density[sourceY * artwork.width + sourceColumns[x]]
    }
  }
  return { columns, rows, samples }
}

function smooth(t) {
  const value = Math.max(0, Math.min(1, t))
  return value * value * (3 - 2 * value)
}

export function drawReveal(context, field, x, y, reveal, phase, energy, opacity, reduced) {
  const { radius, magnification, ripple: rippleAmplitude, dotLimit } = reveal
  const levels = 32
  const paths = Array.from({ length: levels + 1 }, () => new Path2D())
  const left = Math.max(0, Math.ceil((x - radius) / dotStep - .5))
  const right = Math.min(field.columns, Math.ceil((x + radius) / dotStep - .5))
  const top = Math.max(0, Math.ceil((y - radius) / dotStep - .5))
  const bottom = Math.min(field.rows, Math.ceil((y + radius) / dotStep - .5))
  const drift = reduced ? 0 : phase

  for (let row = top; row < bottom; row++) {
    for (let column = left; column < right; column++) {
      const px = (column + .5) * dotStep
      const py = (row + .5) * dotStep
      const dx = px - x
      const dy = py - y
      const distance = Math.hypot(dx, dy) / radius
      if (distance >= 1) continue

      // Lobes drift at different speeds, so the outline changes shape as it moves.
      const angle = Math.atan2(dy, dx)
      const reach = .94
        + .19 * Math.cos(angle * 2 - drift * 1.05)
        + .15 * Math.sin(angle * 3 + drift * 1.4)
        + .075 * Math.cos(angle * 5 - drift * .7)
      // Fade dot opacity across the whole mask while keeping the dots sharp.
      const feather = (1 - smooth(distance / reach)) ** 1.65
      const edge = 1 - smooth((distance - .52) / .48)
      const index = row * field.columns + column
      const density = field.samples[index]
      const sourceOpacity = minSourceOpacity + (1 - minSourceOpacity) * density / 255
      const level = Math.round(feather * edge * sourceOpacity * levels)
      if (!level) continue

      const base = radii[density]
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
