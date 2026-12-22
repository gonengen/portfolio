import groups from './portraitGeometry.json'

const star = Array.from({ length: 12 }, (_, index) => {
  const angle = index * Math.PI / 6
  const radius = index % 2 ? .28 : 1
  return [Math.cos(angle) * radius, Math.sin(angle) * radius]
})

const particles = groups.flatMap((group, originalColor) => group.map(([index, layer, size, ...positions]) => ({
  index,
  depth: (layer - 14.5) * 4,
  drift: Math.sin(index * 2.39) * 18,
  radius: size * .8,
  isBolt: originalColor === 0,
  positions,
})))

function colorOrder(index) {
  let bits = Math.imul(index ^ 0x9e3779b9, 0x45d9f3b)
  bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b)
  return (bits ^ (bits >>> 16)) >>> 0
}

// Assign colors independently to the even and odd particle IDs. The mobile
// subset keeps the same balance and color assignments as the full artwork.
const compactGroups = Array.from({ length: 5 }, () => [])
const fullGroups = Array.from({ length: 5 }, () => [])
for (const parity of [0, 1]) {
  const tier = particles.filter(({ index }) => index % 2 === parity)
    .sort((a, b) => colorOrder(a.index) - colorOrder(b.index))
  tier.forEach((particle, index) => {
    const color = index < tier.length / 5 ? 1 + index % 4 : 0
    fullGroups[color].push(particle)
    if (parity === 0) compactGroups[color].push(particle)
  })
}

export function createPortraitRenderer(canvas) {
  const context = canvas.getContext('2d')
  if (!context) return () => {}

  return (stage, progress, width, height, colors) => {
    const compact = width < 550
    const ratio = Math.min(compact ? 1.25 : 1.5, window.devicePixelRatio || 1)
    const pixelWidth = Math.round(width * ratio)
    const pixelHeight = Math.round(height * ratio)
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight
    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0)
    context.clearRect(0, 0, width, height)

    const from = stage * 2
    const to = Math.min(4, stage + 1) * 2
    const wave = Math.sin(Math.PI * progress)
    const scale = Math.min(width / 570, height / 570)
    context.translate(width / 2, height / 2)
    context.scale(scale, scale)

    const colorGroups = compact ? compactGroups : fullGroups
    const boltScale = stage === 0 ? 1 + .35 * (1 - progress) : 1
    for (const [index, group] of colorGroups.entries()) {
      context.fillStyle = colors[index]
      context.beginPath()
      for (const particle of group) {
        const { positions, depth, drift, radius: baseRadius, isBolt } = particle
        const radius = baseRadius * (isBolt ? boltScale : 1)
        const x = positions[from] + (positions[to] - positions[from]) * progress + depth * wave
        const y = positions[from + 1] + (positions[to + 1] - positions[from + 1]) * progress + drift * wave
        context.moveTo(x + radius, y)
        for (let vertex = 1; vertex < star.length; vertex++) {
          const [dx, dy] = star[vertex]
          context.lineTo(x + dx * radius, y + dy * radius)
        }
        context.closePath()
      }
      context.fill()
    }
  }
}
