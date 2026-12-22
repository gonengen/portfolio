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
  originalColor,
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
const compactPortraitPairs = Array.from({ length: 25 }, () => [])
const fullPortraitPairs = Array.from({ length: 25 }, () => [])
for (const parity of [0, 1]) {
  const tier = particles.filter(({ index }) => index % 2 === parity)
    .sort((a, b) => colorOrder(a.index) - colorOrder(b.index))
  // Rank the existing front-facing coordinates without altering geometry.
  // Preserve the original dark detail group around the eyes and brows.
  const regions = tier.map((particle) => {
    const [x, y] = particle.positions.slice(8)
    const detail = particle.originalColor === 1 && y >= -155 && y < 65
    return { particle, x: Math.abs(x), y, detail, scatter: colorOrder(particle.index) / 0x100000000 }
  })
  const portraitColors = new Map()
  function assign(color, fraction, score) {
    regions.filter(({ particle }) => !portraitColors.has(particle))
      .map((region) => ({ particle: region.particle, rank: score(region) }))
      .sort((a, b) => b.rank - a.rank)
      .slice(0, Math.round(tier.length * fraction))
      .forEach(({ particle }) => portraitColors.set(particle, color))
  }
  assign(2, .08, ({ y, scatter }) => -y + scatter * 115)
  assign(1, .20, ({ x, y, detail, scatter }) =>
    -Math.abs(y - 48) - x * .65 - (detail ? 160 : 0) + scatter * 120)
  assign(3, .25, ({ x, y, detail, scatter }) =>
    -Math.abs(y + 18) + x * .38 - (detail ? 160 : 0) + scatter * 220)
  assign(4, .02, ({ particle, detail }) =>
    colorOrder(particle.index + particles.length) / 0x100000000 - (detail ? 1 : 0))
  tier.forEach((particle, index) => {
    const color = index < tier.length / 5 ? 1 + index % 4 : 0
    fullGroups[color].push(particle)
    if (parity === 0) compactGroups[color].push(particle)
    const pair = color * 5 + (portraitColors.get(particle) ?? 0)
    fullPortraitPairs[pair].push(particle)
    if (parity === 0) compactPortraitPairs[pair].push(particle)
  })
}

function blendColors(from, to, amount) {
  const channels = [1, 3, 5].map((offset) => {
    const start = parseInt(from.slice(offset, offset + 2), 16)
    const end = parseInt(to.slice(offset, offset + 2), 16)
    return Math.round(start + (end - start) * amount)
  })
  return `rgb(${channels.join(', ')})`
}

export function createPortraitRenderer(canvas) {
  const context = canvas.getContext('2d')
  if (!context) return () => {}

  return (stage, progress, width, height, colors, dark) => {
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

    const portraitAmount = dark ? stage === 4 ? 1 : stage === 3 ? progress : 0 : 0
    const colorGroups = portraitAmount
      ? compact ? compactPortraitPairs : fullPortraitPairs
      : compact ? compactGroups : fullGroups
    const boltScale = stage === 0 ? 1 + .35 * (1 - progress) : 1
    for (const [index, group] of colorGroups.entries()) {
      if (!group.length) continue
      context.fillStyle = portraitAmount
        ? blendColors(colors[Math.floor(index / 5)], colors[index % 5], portraitAmount)
        : colors[index]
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
