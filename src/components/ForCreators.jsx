import { useScrollReveal } from '../hooks/useScrollReveal'

const ForCreators = () => {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2 })

  const features = [
    'Paid collaborations',
    'Transparent communication',
    'Trend & content strategy',
    'Work with top brands',
  ]

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="creators"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-bl from-neon-purple/10 via-transparent to-hyper-blue/10"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual Element */}
            <div className={`scroll-reveal lg:order-2 ${isRevealed ? 'revealed' : ''}`}>
              <div className="glass rounded-3xl p-12 relative overflow-hidden hover:scale-105 transition-all duration-300 group">
                <div className="absolute top-0 left-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-hyper-blue/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
                <div className="relative z-10">
                  <div className="text-6xl mb-4 animate-float">✨</div>
                  <h3 className="text-2xl font-bold mb-4 group-hover-gradient-text transition-all duration-300">Fair Partnerships</h3>
                  <p className="text-gray-300">
                    Get paid fairly, work with premium brands, and grow your creator career with our support.
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={`scroll-reveal lg:order-1 ${isRevealed ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Creators: <span className="gradient-text">Work With the Best Brands</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Join Hypora's creator network and access premium brand partnerships. We ensure transparent communication, fair compensation, and strategic support to help you create content that converts.
              </p>

              <ul className="space-y-4 mb-8">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-4 text-gray-300"
                  >
                    <svg
                      className="w-6 h-6 text-neon-purple flex-shrink-0 mt-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-lg">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-gradient-to-r from-neon-purple to-hyper-blue rounded-full text-lg font-semibold hover:scale-110 hover:shadow-2xl hover:shadow-neon-purple/70 transition-all duration-300 shadow-lg shadow-neon-purple/50 relative overflow-hidden group"
              >
                <span className="relative z-10">Join as a Creator</span>
                <span className="absolute inset-0 bg-gradient-to-r from-hyper-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ForCreators

