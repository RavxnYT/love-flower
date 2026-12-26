import { useEffect, useRef } from 'react'
import { rng32 } from '../utils/typographyPlacement'

function spark(ctx, x, y, size) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size)
  glow.addColorStop(0, '#fffbdc')
  glow.addColorStop(0.14, '#ffce99a8')
  glow.addColorStop(0.4, '#ff958132')
  glow.addColorStop(1, '#f4746700')
  ctx.fillStyle = glow
  ctx.fillRect(x - size, y - size, size * 2, size * 2)
  ctx.beginPath()
  ctx.moveTo(x, y - size)
  for (const [dx, dy] of [[0.74, 0], [0, 1], [-0.74, 0], [0, -1]]) {
    ctx.quadraticCurveTo(x, y, x + dx * size, y + dy * size)
  }
  ctx.fillStyle = '#fff2ce'
  ctx.fill()
}

// A stationary field of pinpricks behind the slowly moving petals.
function paintSky(canvas) {
  const dpr = Math.min(window.devicePixelRatio, 2)
  const w = canvas.clientWidth, h = canvas.clientHeight
  canvas.width = w * dpr
  canvas.height = h * dpr
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)
  const rand = rng32(127)
  for (let i = 0; i < w * h / 960; i++) {
    const x = rand() * w, y = rand() * h
    const r = rand() ** 4
    ctx.globalAlpha = (0.18 + rand() * 0.78) * (Math.abs(x / w - 0.5) < 0.2 ? 0.42 : 1)
    ctx.fillStyle = rand() > 0.4 ? '#ffdfad' : '#ff95ae'
    ctx.beginPath()
    ctx.arc(x, y, 0.35 + r, 0, Math.PI * 2)
    ctx.fill()
    if (r > 0.86) spark(ctx, x, y, 4 + rand() * 7)
  }
}

// Sample the two lobes at even intervals along a curved, tapered heart.
function paintHeart(canvas) {
  const ctx = canvas.getContext('2d')
  ctx.setTransform(3, 0, 0, 3, 0, 0)
  ctx.clearRect(0, 0, 300, 250)
  const rand = rng32(14)
  const point = (t, depth = 0) => {
    const s = Math.sin(t), c = Math.cos(t)
    const x = s ** 3 * (91 + depth)
    const y = -5.55 * (13 * c - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
    return [150 + x, 113 + y * (1 + depth / 80)]
  }
  const path = (depth) => {
    ctx.beginPath()
    for (let i = 0; i <= 360; i++) ctx.lineTo(...point(i * Math.PI / 180, depth))
    ctx.closePath()
  }
  const light = ctx.createRadialGradient(149, 124, 4, 142, 122, 98)
  light.addColorStop(0, '#bd083a1c')
  light.addColorStop(0.72, '#e20e4c49')
  light.addColorStop(1, '#ff477c9c')
  path(0)
  ctx.fillStyle = light
  ctx.fill()
  ctx.globalCompositeOperation = 'lighter'
  for (const [width, color] of [[14, '#ff0a4222'], [6, '#ff3c7533'], [2, '#ff6f9955'], [0.75, '#ffcd9fbe']]) {
    ctx.lineWidth = width
    ctx.strokeStyle = color
    ctx.shadowBlur = width * 4
    ctx.shadowColor = '#ff145d'
    ctx.stroke()
  }
  ctx.shadowBlur = 0
  for (let i = 0; i < 3000; i++) {
    const t = rand() * Math.PI * 2
    const spread = rand() ** 4 * 26 + 2
    const [x, y] = point(t, (rand() - 0.5) * spread * 2)
    ctx.fillStyle = rand() < 0.2 ? '#ffdc8e' : '#ff507e'
    ctx.globalAlpha = 0.18 + rand() * 0.66
    ctx.beginPath()
    ctx.arc(x + (rand() - 0.5) * spread, y + (rand() - 0.5) * spread, 0.2 + rand() ** 3, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 0.95
  for (const [t, size] of [[0.86, 8], [1.24, 15], [2.25, 8], [3.14, 12], [4.13, 7], [4.8, 12], [5.24, 6]]) {
    spark(ctx, ...point(t), size)
  }
}

// Left, top, size, rotation, depth of field. Keep the middle clear for the invitation.
const petals = [
  [3, 13, 78, 55, 2.4], [21, 6, 30, -20, 0.5], [13, 43, 42, -35, 0],
  [24, 68, 23, 67, 0.6], [7, 82, 119, 10, 3], [31, 95, 48, -43, 1],
  [80, 15, 56, -28, 0.3], [95, 3, 109, 210, 3], [88, 36, 21, 31, 0.6],
  [94, 61, 72, -72, 1.5], [75, 77, 39, 190, 0], [85, 97, 100, 12, 3],
  [63, 7, 16, 135, 1], [60, 92, 21, 65, 1],
]

export default function Opening({ onStart, starting, leaving, onExit }) {
  const sky = useRef(null), heart = useRef(null)
  useEffect(() => {
    paintHeart(heart.current)
    const resize = () => paintSky(sky.current)
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <section className={leaving ? 'opening leaving' : 'opening'}
      onAnimationEnd={(e) => { if (e.animationName === 'depart') onExit() }}>
      <canvas aria-hidden="true" className="sky" ref={sky} />
      <div className="petals" aria-hidden="true">
        {petals.map(([x, y, width, angle, blur], i) => (
          <i key={i} style={{
            left: x + '%', top: y + '%', '--width': width, rotate: angle + 'deg',
            filter: 'blur(' + blur + 'px)', animationDelay: -i * 2.4 + 's',
          }} />
        ))}
      </div>
      <div className="invitation">
        <h1>For Lynn,<em>and Lynn only.</em></h1>
        <button className="begin" onClick={onStart} disabled={starting}>
          <canvas ref={heart} width="900" height="750" aria-hidden="true" />
          <span>Tap the heart to begin</span>
        </button>
      </div>
    </section>
  )
}
