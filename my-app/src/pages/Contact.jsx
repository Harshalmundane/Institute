import React from 'react'
import { ArrowRight } from "lucide-react"
import contact from '../img/Reception.png'
const Contact = () => {
  return (
    <div>
        <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left side - Office Image */}
          <div className="relative">
          <img
  src={contact}
  alt="Fireblaze AI School modern office interior with geometric wall design"
  width={600}
  height={600}
  className="w-full h-auto object-cover rounded-2xl shadow-lg"
/>

          </div>

          {/* Right side - Contact Form */}
          <div className="space-y-6">
            {/* Header tag */}
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                Education For Everyone
              </span>
            </div>

            {/* Main heading */}
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">For Enquiry You Can Contact</h2>

            {/* Contact Form */}
            <form className="space-y-4 pt-4">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone No."
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Your Subject"
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              <div>
                <textarea
                  placeholder="Message"
                  rows={5}
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <span>CONTACT NOW</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Contact