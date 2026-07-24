type Particle = {
  x: number
  y: number
  z: number
  vx: number
  vy: number
  r: number
  a: number
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initCanvasBackground(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return () => {}

  let width = 0
  let height = 0
  let dpr = 1
  let raf = 0
  let particles: Particle[] = []
  let pointerX = 0.5
  let pointerY = 0.5
  let targetX = 0.5
  let targetY = 0.5
  let t = 0

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const count = Math.round(Math.min(90, (width * height) / 18000))
    particles = Array.from({ length: count }, () => spawn())
  }

  const spawn = (): Particle => ({
    x: Math.random() * width,
    y: Math.random() * height,
    z: 0.35 + Math.random() * 0.65,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    r: 0.6 + Math.random() * 1.8,
    a: 0.15 + Math.random() * 0.55,
  })

  const drawStatic = () => {
    const g = ctx.createRadialGradient(
      width * 0.3,
      height * 0.25,
      0,
      width * 0.5,
      height * 0.55,
      Math.max(width, height) * 0.75,
    )
    g.addColorStop(0, 'rgba(45, 90, 95, 0.35)')
    g.addColorStop(0.45, 'rgba(12, 22, 34, 0.7)')
    g.addColorStop(1, 'rgba(7, 9, 13, 1)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, width, height)

    for (const p of particles) {
      ctx.beginPath()
      ctx.fillStyle = `rgba(180, 220, 220, ${p.a * 0.45})`
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const frame = () => {
    t += 0.004
    pointerX += (targetX - pointerX) * 0.04
    pointerY += (targetY - pointerY) * 0.04

    const px = (pointerX - 0.5) * 40
    const py = (pointerY - 0.5) * 28

    ctx.clearRect(0, 0, width, height)

    const nebula = ctx.createRadialGradient(
      width * 0.28 + px * 0.4,
      height * 0.22 + py * 0.4,
      20,
      width * 0.5,
      height * 0.55,
      Math.max(width, height) * 0.8,
    )
    nebula.addColorStop(0, 'rgba(62, 140, 130, 0.28)')
    nebula.addColorStop(0.35, 'rgba(28, 56, 72, 0.4)')
    nebula.addColorStop(0.7, 'rgba(10, 16, 24, 0.85)')
    nebula.addColorStop(1, 'rgba(7, 9, 13, 1)')
    ctx.fillStyle = nebula
    ctx.fillRect(0, 0, width, height)

    const accent = ctx.createRadialGradient(
      width * 0.72 + Math.sin(t) * 30 - px * 0.3,
      height * 0.7 + Math.cos(t * 0.8) * 24 - py * 0.3,
      10,
      width * 0.72,
      height * 0.7,
      Math.max(width, height) * 0.45,
    )
    accent.addColorStop(0, 'rgba(94, 234, 212, 0.08)')
    accent.addColorStop(1, 'rgba(7, 9, 13, 0)')
    ctx.fillStyle = accent
    ctx.fillRect(0, 0, width, height)

    for (const p of particles) {
      p.x += p.vx + (pointerX - 0.5) * 0.12 * p.z
      p.y += p.vy + (pointerY - 0.5) * 0.1 * p.z

      if (p.x < -10) p.x = width + 10
      if (p.x > width + 10) p.x = -10
      if (p.y < -10) p.y = height + 10
      if (p.y > height + 10) p.y = -10

      const glow = 0.5 + Math.sin(t * 2 + p.x * 0.01) * 0.5
      ctx.beginPath()
      ctx.fillStyle = `rgba(190, 235, 230, ${p.a * (0.35 + glow * 0.35)})`
      ctx.arc(p.x + px * p.z * 0.15, p.y + py * p.z * 0.15, p.r * p.z, 0, Math.PI * 2)
      ctx.fill()
    }

    raf = requestAnimationFrame(frame)
  }

  const onPointer = (e: PointerEvent) => {
    targetX = e.clientX / width
    targetY = e.clientY / height
  }

  resize()

  if (prefersReducedMotion()) {
    drawStatic()
    window.addEventListener('resize', () => {
      resize()
      drawStatic()
    })
    return () => window.removeEventListener('resize', resize)
  }

  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onPointer, { passive: true })
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointer)
  }
}
