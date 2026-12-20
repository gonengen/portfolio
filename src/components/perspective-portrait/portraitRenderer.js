import groups from './portraitGeometry.json'

const colors = ['#EB614C', '#4492FF', '#EB9BFF', '#79DF46']
const markScale = 1.25
const hexagon = Array.from({ length: 6 }, (_, index) => {
  const angle = index * Math.PI / 3
  return [Math.cos(angle), Math.sin(angle)]
})
const star = Array.from({ length: 12 }, (_, index) => {
  const angle = index * Math.PI / 6
  const radius = index % 2 ? .28 : 1
  return [Math.cos(angle) * radius, Math.sin(angle) * radius]
})

export function createPortraitRenderer(canvas, shape = 'asterisk') {
  const context = canvas.getContext('2d')
  if (!context) return () => {}
  const vertices = shape === 'hexagon' ? hexagon : star

  return (angle, width, height) => {
    const compact = width < 600
    const ratio = Math.min(compact ? 1.25 : 1.5, window.devicePixelRatio || 1)
    const pixelWidth = Math.round(width * ratio)
    const pixelHeight = Math.round(height * ratio)
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight
    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0)
    context.clearRect(0, 0, width, height)

    const radians = angle * Math.PI / 180
    const cosine = Math.cos(radians)
    const sine = Math.sin(radians)
    const scale = Math.min(width / 550, height / 570)
    const edgeOn = Math.abs(cosine) < .015
    context.translate(width / 2, height / 2)
    context.scale(scale, scale)

    for (const [index, group] of groups.entries()) {
      context.fillStyle = colors[index]
      context.beginPath()
      for (let point = 0; point < group.length; point += compact ? 2 : 1) {
        const [x, y, layer, size] = group[point]
        const centerX = x * cosine + (layer - 14.5) * 12 * sine
        const baseRadius = size * .65
        if (edgeOn) {
          context.rect(centerX - .35, y - baseRadius, .7, baseRadius * 2)
          continue
        }
        const radius = baseRadius * markScale
        context.moveTo(centerX + radius * cosine, y)
        for (let vertex = 1; vertex < vertices.length; vertex++) {
          const [dx, dy] = vertices[vertex]
          context.lineTo(centerX + dx * radius * cosine, y + dy * radius)
        }
        context.closePath()
      }
      context.fill()
    }
  }
}
