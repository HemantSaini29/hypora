import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const Contact = () => {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.2 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'brand',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      type: 'brand',
      message: '',
    })
  }

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-hyper-blue/10 via-transparent to-neon-purple/10"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        <div className={`max-w-2xl mx-auto scroll-reveal ${isRevealed ? 'revealed' : ''}`}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Ready to start your influencer marketing journey? Let's talk.
            </p>
            <div className="glass rounded-2xl p-6 max-w-md mx-auto mb-8 hover:scale-105 transition-transform duration-300">
              <p className="text-white font-semibold mb-3">Direct Contact</p>
              <div className="space-y-2 text-sm">
                <a 
                  href="mailto:hemant.hypora@gmail.com" 
                  className="block text-gray-300 hover:text-hyper-blue transition-colors duration-300"
                >
                  📧 hemant.hypora@gmail.com
                </a>
                <a 
                  href="tel:+919899113951" 
                  className="block text-gray-300 hover:text-hyper-blue transition-colors duration-300"
                >
                  📱 +91 9899113951
                </a>
                <p className="text-gray-400 text-xs mt-3">
                  Contact <span className="text-white font-semibold">Hemant Saini</span>, Owner of Hypora
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 md:p-12 space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-hyper-blue transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-hyper-blue transition-colors duration-300"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-300 mb-2">
                I am a
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-hyper-blue transition-colors duration-300"
              >
                <option value="brand">Brand</option>
                <option value="creator">Creator</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-hyper-blue transition-colors duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-hyper-blue to-neon-purple rounded-full text-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg shadow-hyper-blue/50"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

