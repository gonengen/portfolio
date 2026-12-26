import groups from './portraitGeometry.json'

// The old star covered about 27% of its outer circle. Smaller filled
// dots keep the ink coverage close while preserving the fine outlines.
const dotRadii = [1, 1.4, 1.8].map((ratio) => 1.2 * ratio)
const fullCircle = Math.PI * 2

const particles = groups.flatMap((group, originalColor) => group.map(([index, layer, size, ...positions]) => ({
  index,
  depth: (layer - 14.5) * 4,
  drift: Math.sin(index * 2.39) * 18,
  radius: dotRadii[size < 3.5 ? 0 : size < 4.65 ? 1 : 2],
  portraitRadius: size * .414,
  originalColor,
  isBolt: originalColor === 0,
  positions,
})))

function isPortraitHair(x, y) {
  return y < -176 || (y < -95 && Math.abs(x) > 107)
}

function colorOrder(index) {
  let bits = Math.imul(index ^ 0x9e3779b9, 0x45d9f3b)
  bits = Math.imul(bits ^ (bits >>> 16), 0x45d9f3b)
  return (bits ^ (bits >>> 16)) >>> 0
}

// Assign colors independently to the even and odd particle IDs. The mobile
// subset keeps the same balance and color assignments as the full artwork.
const compactGroups = Array.from({ length: 5 }, () => [])
const fullGroups = Array.from({ length: 5 }, () => [])
const fullPortraitPairs = Array.from({ length: 25 }, () => [])
const compactPortraitGroups = Array.from({ length: 5 }, () => [])
const compactFacePairs = Array.from({ length: 25 }, () => [])
for (const parity of [0, 1]) {
  const tier = particles.filter(({ index }) => index % 2 === parity)
    .sort((a, b) => colorOrder(a.index) - colorOrder(b.index))
  // Rank the existing front-facing coordinates without altering geometry.
  // Preserve the original dark detail group around the eyes and brows.
  const regions = tier.map((particle) => {
    const [x, y] = particle.positions.slice(8)
    const hair = isPortraitHair(x, y)
    const detail = particle.originalColor === 1 && !hair && (
      (y >= -96 && y < -35 && Math.abs(x) > 20) || (y >= 107 && y < 160 && Math.abs(x) < 65)
    )
    return { particle, x: Math.abs(x), y, hair, detail, scatter: colorOrder(particle.index) / 0x100000000 }
  })
  const portraitColors = new Map()
  function assign(color, fraction, score) {
    regions.filter(({ particle }) => !portraitColors.has(particle))
      .map((region) => ({ particle: region.particle, rank: score(region) }))
      .sort((a, b) => b.rank - a.rank)
      .slice(0, Math.round(tier.length * fraction))
      .forEach(({ particle }) => portraitColors.set(particle, color))
  }
  assign(2, .25, ({ hair, y, scatter }) => (hair ? 160 : 0) - y * .25 + scatter * 100)
  assign(1, .04, ({ x, y, hair, detail, scatter }) =>
    -Math.abs(y - 44) - Math.abs(x - 66) - (hair || detail ? 200 : 0) + scatter * 82)
  assign(4, .01, ({ particle, hair, detail }) =>
    colorOrder(particle.index + particles.length) / 0x100000000 - (hair || detail ? 1 : 0))
  assign(3, .40, ({ y, hair, detail, scatter }) =>
    -Math.abs(y - 5) * .18 - (hair || detail ? 115 : 0) + scatter * 125)
  tier.forEach((particle, index) => {
    const color = index < tier.length / 5 ? 1 + index % 4 : 0
    const [x, y] = particle.positions.slice(8)
    // Restore native points around the face on mobile, while keeping the
    // coarser sampling in the dense crown and the lower neck.
    particle.mobileFacialDetail = parity === 1 && y >= -168 && y <= 186
    if (parity === 0 || particle.mobileFacialDetail) {
      compactPortraitGroups[color].push(particle)
    }
    const brow = Math.exp(-(((Math.abs(x) - 50) / 44) ** 2 + ((y + 69) / 35) ** 2))
    const nose = Math.exp(-((x / 30) ** 2 + ((y - 14) / 63) ** 2))
    const mouth = Math.exp(-((x / 61) ** 2 + ((y - 116) / 42) ** 2))
    const detail = Math.max(brow, nose, mouth)
    // Keep small tonal marks small and give the native feature strokes
    // more weight, with a softer treatment for the lit dark-mode portrait.
    particle.lightPortraitRadius = particle.portraitRadius * (1.03 + .29 * detail)
    particle.darkPortraitRadius = particle.portraitRadius * (1 + .19 * detail)
    // Ease the overlapping foreground marks in the subject's left nostril.
    const nostrilDistance = ((x + 7) / 16) ** 2 + ((y - 26) / 13) ** 2
    const nostrilWeight = Math.max(0, 1 - nostrilDistance)
    if (color === 0 && nostrilWeight > 0) {
      const crowded = nostrilWeight > .55 && colorOrder(particle.index + particles.length) % 3 === 0
      particle.lightPortraitRadius *= crowded ? 0 : (1 - .48 * nostrilWeight) * Math.sqrt(1 - .04 * nostrilWeight)
    }
    fullGroups[color].push(particle)
    if (parity === 0) compactGroups[color].push(particle)
    const pair = color * 5 + (portraitColors.get(particle) ?? 0)
    fullPortraitPairs[pair].push(particle)
    if (parity === 0 || particle.mobileFacialDetail) compactFacePairs[pair].push(particle)
  })
}

// Small, deterministic accents fill the forehead, nose and cheeks while
// leaving the eye sockets and mouth drawn entirely by the original particles.
const facialAccents = [
  [0, -127, 84, 25, 36],
  [-72, 32, 32, 35, 24],
  [76, 31, 32, 35, 24],
  [0, -14, 19, 45, 24],
].flatMap(([centerX, centerY, width, height, count], region) =>
  Array.from({ length: count }, (_, index) => {
    const sample = Math.sqrt((index + .5) / count)
    const angle = index * Math.PI * (3 - Math.sqrt(5)) + region
    return [centerX + Math.cos(angle) * width * sample, centerY + Math.sin(angle) * height * sample]
  })
)

function traceDot(context, x, y, radius) {
  context.moveTo(x + radius, y)
  context.arc(x, y, radius, 0, fullCircle)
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

    const portraitProgress = stage === 4 ? 1 : stage === 3 ? progress : 0
    const portraitAmount = dark ? portraitProgress : 0
    const colorGroups = portraitAmount
      ? compact ? compactFacePairs : fullPortraitPairs
      : compact ? portraitProgress ? compactPortraitGroups : compactGroups : fullGroups
    const boltScale = stage === 0 ? 1 + .35 * (1 - progress) : 1
    for (const [index, group] of colorGroups.entries()) {
      if (!group.length) continue
      context.fillStyle = portraitAmount
        ? blendColors(colors[Math.floor(index / 5)], colors[index % 5], portraitAmount)
        : colors[index]
      context.beginPath()
      for (const particle of group) {
        const { positions, depth, drift, radius: baseRadius, isBolt } = particle
        const hairScale = portraitAmount && isPortraitHair(positions[8], positions[9])
          ? 1 - .27 * portraitAmount
          : 1
        const finalRadius = dark ? particle.darkPortraitRadius : particle.lightPortraitRadius
        const radius = (baseRadius + (finalRadius - baseRadius) * portraitProgress)
          * (isBolt ? boltScale : 1) * hairScale
        const entryScale = compact && particle.mobileFacialDetail ? portraitProgress : 1
        const x = positions[from] + (positions[to] - positions[from]) * progress + depth * wave
        const y = positions[from + 1] + (positions[to + 1] - positions[from + 1]) * progress + drift * wave
        if (radius > 0) traceDot(context, x, y, radius * entryScale)
      }
      context.fill()
    }

    const accentOpacity = Math.max(0, (portraitAmount - .65) / .35) * .46
    if (accentOpacity) {
      context.fillStyle = colors[3]
      context.globalAlpha = accentOpacity
      context.beginPath()
      for (let index = 0; index < facialAccents.length; index++) {
        const [x, y] = facialAccents[index]
        traceDot(context, x, y, .8 + (colorOrder(index + particles.length * 2) / 0x100000000) * .52)
      }
      context.fill()
      context.globalAlpha = 1
    }
  }
}
