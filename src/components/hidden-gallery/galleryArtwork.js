import abstract from './artwork/abstract.webp'
import robonote from './artwork/robonote.webp'
import antelope from './artwork/antelope.webp'
import easy from './artwork/easy.webp'
import brod from './artwork/brod.webp'
import pixcell from './artwork/pixcell.webp'
import membership from './artwork/membership.webp'

// Horizontal focal points from portfolio-dots-v3. Null excludes the work on mobile.
const compositions = [
  [abstract, .25],
  [robonote, null],
  [antelope, .5],
  [easy, .5],
  [brod, .5],
  [pixcell, null],
  [membership, .75],
]

let artworkRequest

export function getGalleryArtwork() {
  artworkRequest ??= Promise.all(compositions.map(async ([src, mobileFocus]) => {
    const image = new Image()
    image.src = src
    await image.decode()
    const scale = Math.min(1, 800 / Math.max(image.naturalWidth, image.naturalHeight))
    const width = Math.round(image.naturalWidth * scale)
    const height = Math.round(image.naturalHeight * scale)
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, width, height)
    context.drawImage(image, 0, 0, width, height)
    const rgba = context.getImageData(0, 0, width, height).data
    const density = new Uint8Array(width * height)
    for (let i = 0; i < density.length; i++) {
      const offset = i * 4
      density[i] = Math.round(255 - (.2126 * rgba[offset] + .7152 * rgba[offset + 1] + .0722 * rgba[offset + 2]))
    }
    return { width, height, density, mobileFocus }
  })).catch((error) => {
    artworkRequest = undefined
    throw error
  })
  return artworkRequest
}
