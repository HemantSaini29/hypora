import { useEffect, useRef } from 'react'

const Hero = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 80
    const connections = []

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 3 + 1
        this.speedX = (Math.random() - 0.5) * 0.8
        this.speedY = (Math.random() - 0.5) * 0.8
        this.opacity = Math.random() * 0.5 + 0.3
        this.pulse = Math.random() * Math.PI * 2
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.pulse += 0.02

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1
      }

      draw() {
        const pulseSize = this.size + Math.sin(this.pulse) * 0.5
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, pulseSize * 2)
        gradient.addColorStop(0, `rgba(41, 109, 255, ${this.opacity})`)
        gradient.addColorStop(0.5, `rgba(138, 45, 255, ${this.opacity * 0.5})`)
        gradient.addColorStop(1, 'transparent')
        
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, pulseSize, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const opacity = (1 - distance / 150) * 0.2
            ctx.strokeStyle = `rgba(41, 109, 255, ${opacity})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })
      drawConnections()
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'radial-gradient(circle at 20% 50%, rgba(41, 109, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(138, 45, 255, 0.1) 0%, transparent 50%)' }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-animate opacity-20"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center fade-in">
        <div className="mb-4 animate-float">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text animate-gradient">Hypora</span>
            <br />
            <span className="text-white">The Future of</span>
            <br />
            <span className="gradient-text animate-gradient">Influencer Marketing</span>
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto animate-fade-in-up">
          We connect <span className="text-hyper-blue font-semibold animate-pulse-slow">Brands</span> ×{' '}
          <span className="text-neon-purple font-semibold animate-pulse-slow" style={{ animationDelay: '0.5s' }}>Creators</span> to drive real growth and real results.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button
            onClick={() => scrollToSection('brands')}
            className="px-8 py-4 bg-gradient-to-r from-hyper-blue to-neon-purple rounded-full text-lg font-semibold hover:scale-110 hover:shadow-2xl hover:shadow-hyper-blue/70 transition-all duration-300 shadow-lg shadow-hyper-blue/50 relative overflow-hidden group"
          >
            <span className="relative z-10">For Brands</span>
            <span className="absolute inset-0 bg-gradient-to-r from-neon-purple to-hyper-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
          <button
            onClick={() => scrollToSection('creators')}
            className="px-8 py-4 glass rounded-full text-lg font-semibold hover:scale-110 hover:bg-white/10 transition-all duration-300 border border-hyper-blue/50 hover:border-hyper-blue relative overflow-hidden group"
          >
            <span className="relative z-10">For Creators</span>
            <span className="absolute inset-0 bg-gradient-to-r from-hyper-blue/20 to-neon-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white opacity-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  )
}

export default Hero

