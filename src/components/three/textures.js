import * as THREE from 'three'

// Cache generated canvas textures to avoid recreating on re-renders
const textureCache = new Map()

/**
 * Generates a transparent wraparound cup logo texture reading "GOHAN BLOC"
 * matching the bold blue cup branding from the reference photos.
 */
export function getCupLogoTexture() {
  const key = 'cup-logo'
  if (textureCache.has(key)) return textureCache.get(key)

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Print logo twice across circumference (front & subtle back)
  const drawMark = (centerX) => {
    ctx.save()
    ctx.translate(centerX, 256)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Slight white outline for crisp contrast against dark coffees
    ctx.font = '900 108px "Plus Jakarta Sans", Arial Black, sans-serif'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 10
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)'
    ctx.strokeText('GOHAN', 0, -48)
    ctx.strokeText('BLOC', 0, 56)

    // Signature Gohan Bloc cobalt/dongker blue
    ctx.fillStyle = '#0E4E9A'
    ctx.fillText('GOHAN', 0, -48)
    ctx.fillStyle = '#1462B8'
    ctx.fillText('BLOC', 0, 56)

    ctx.restore()
  }

  drawMark(256)
  drawMark(768)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  textureCache.set(key, texture)
  return texture
}

/**
 * Generates a layered organic gradient texture for iced drinks inside the cup.
 */
export function getDrinkGradientTexture(topColor, midColor, bottomColor) {
  const key = `drink-${topColor}-${midColor}-${bottomColor}`
  if (textureCache.has(key)) return textureCache.get(key)

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  const grad = ctx.createLinearGradient(0, 0, 0, 512)
  grad.addColorStop(0, topColor)
  grad.addColorStop(0.48, midColor)
  grad.addColorStop(1, bottomColor)

  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)

  // Add subtle wabi-sabi organic swirl clouds
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const r = 40 + Math.random() * 90
    const blob = ctx.createRadialGradient(x, y, 4, x, y, r)
    const color = i % 2 === 0 ? topColor : bottomColor
    blob.addColorStop(0, `${color}33`)
    blob.addColorStop(1, `${color}00`)
    ctx.fillStyle = blob
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  textureCache.set(key, texture)
  return texture
}

/**
 * Generates a white paper rice bowl wrap texture with bold blue GOHAN BLOC branding.
 */
export function getBowlWrapTexture() {
  const key = 'bowl-wrap'
  if (textureCache.has(key)) return textureCache.get(key)

  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  // Warm paper white base
  ctx.fillStyle = '#F4F1EA'
  ctx.fillRect(0, 0, 1024, 512)

  // Subtle top & bottom paper shading
  const shade = ctx.createLinearGradient(0, 0, 0, 512)
  shade.addColorStop(0, 'rgba(11,22,41,0.06)')
  shade.addColorStop(0.2, 'rgba(255,255,255,0)')
  shade.addColorStop(0.85, 'rgba(255,255,255,0)')
  shade.addColorStop(1, 'rgba(11,22,41,0.14)')
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, 1024, 512)

  const drawLogo = (cx) => {
    ctx.save()
    ctx.translate(cx, 270)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '900 84px "Plus Jakarta Sans", Arial Black, sans-serif'
    ctx.fillStyle = '#0D3373'
    ctx.fillText('GOHANBLOC', 0, 0)
    ctx.restore()
  }

  drawLogo(256)
  drawLogo(768)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  textureCache.set(key, texture)
  return texture
}

/**
 * Generates a white snack/toast box texture with light blue GOHAN BLOC logo.
 */
export function getToastBoxTexture() {
  const key = 'toast-box'
  if (textureCache.has(key)) return textureCache.get(key)

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#F6F2EA'
  ctx.fillRect(0, 0, 512, 256)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '900 60px "Plus Jakarta Sans", Arial Black, sans-serif'
  ctx.fillStyle = '#1E5BA8'
  ctx.fillText('GOHANBLOC', 256, 128)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, texture)
  return texture
}

/**
 * Generates a toasted brioche bun texture with golden spots and sesame hints.
 */
export function getBunTexture() {
  const key = 'brioche-bun'
  if (textureCache.has(key)) return textureCache.get(key)

  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  const grad = ctx.createRadialGradient(256, 190, 20, 256, 256, 300)
  grad.addColorStop(0, '#E4AD62')
  grad.addColorStop(0.6, '#C88439')
  grad.addColorStop(1, '#9A5B21')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 512, 512)

  // Subtle toasted speckles
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const r = 1 + Math.random() * 3.5
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(92, 48, 16, 0.22)' : 'rgba(255, 224, 165, 0.16)'
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  textureCache.set(key, texture)
  return texture
}
