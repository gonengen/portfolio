import groups from './portraitGeometry.json'

const colors = ['#EB614C', '#4492FF', '#EB9BFF', '#79DF46']
const star = Array.from({ length: 12 }, (_, index) => {
  const angle = index * Math.PI / 6
  const radius = index % 2 ? .28 : 1
  return [Math.cos(angle) * radius, Math.sin(angle) * radius]
})

const particles = groups.map((group) => group.map(([index, layer, size, ...positions]) => ({
  index,
  depth: (layer - 14.5) * 4,
  drift: Math.sin(index * 2.39) * 18,
  radius: size * .8,
  positions,
})))

export function createPortraitRenderer(canvas) {
  const context = canvas.getContext('2d')
  if (!context) return () => {}

  return (stage, progress, width, height) => {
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

    for (const [index, group] of particles.entries()) {
      // Keep the bolt legible at mobile density and return to the original
      // particle size by the time those same marks reach the basketball.
      const sizeScale = stage === 0 && index === 0 ? 1 + .35 * (1 - progress) : 1
      context.fillStyle = colors[index]
      context.beginPath()
      for (const particle of group) {
        if (compact && particle.index % 2) continue
        const { positions, depth, drift } = particle
        const radius = particle.radius * sizeScale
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
