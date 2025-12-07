import { useScrollReveal } from '../hooks/useScrollReveal'

const About = () => {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2 })

  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: 'Growth',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'Strategy',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Results',
    },
  ]

  return (
    <section
      id="about"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12" ref={ref}>
        <div className={`max-w-4xl mx-auto text-center mb-16 scroll-reveal ${isRevealed ? 'revealed' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Hypora</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
            Hypora is a next-generation Influencer Marketing Agency helping brands grow through data-driven campaigns and helping creators access high-quality, fair-paying partnerships.
          </p>
          <div className="glass rounded-2xl p-6 inline-block mt-8 hover:scale-105 transition-transform duration-300">
            <p className="text-lg text-gray-300 mb-2">
              Founded and led by
            </p>
            <p className="text-2xl font-bold gradient-text">
              Hemant Saini
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Owner & Founder of Hypora
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`glass rounded-2xl p-8 text-center hover:scale-110 hover:shadow-2xl hover:shadow-hyper-blue/30 transition-all duration-300 scroll-reveal group ${isRevealed ? 'revealed' : ''}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="text-hyper-blue mb-4 flex justify-center group-hover:text-neon-purple group-hover:scale-110 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white group-hover-gradient-text transition-all duration-300">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

