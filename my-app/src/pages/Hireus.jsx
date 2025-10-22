import { Heart, FileText, MessageSquare, Users, Target, Award, Shield, TrendingUp, Handshake } from "lucide-react"

export default function Hireus() {
  return (
    // Hiring Section
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left side - Content */}
          <div className="space-y-6">
            {/* Header tag */}
            <div className="inline-block">
              <span className="bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                Hire From Fireblaze
              </span>
            </div>

            {/* Main heading */}
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Hire Job Ready Professionals at No Cost!
            </h2>

            {/* Subtext */}
            <p className="text-xl text-gray-600">Reduce your hiring time & cost by 80%</p>

            {/* Star rating */}
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-orange-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Company logos and text */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                {/* IBM Logo placeholder */}
                <div className="flex items-center justify-center w-12 h-8 bg-blue-600 text-white text-xs font-bold rounded">
                  IBM
                </div>
                {/* PT Logo placeholder */}
                <div className="flex items-center justify-center w-10 h-10 bg-blue-500 text-white text-sm font-bold rounded-full">
                  pt
                </div>
                {/* Cloud icon */}
                <div className="flex items-center justify-center w-10 h-10 bg-blue-400 text-white rounded">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5.5 16a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.977A4.5 4.5 0 1113.5 16h-8z" />
                  </svg>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Join Over 200+ Companies</h3>
                <p className="text-gray-600">
                  Shortlist highly efficient trained data analyst and scientist candidates
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6 leading-tight">
              Hire Pre-Qualified Resources at Zero Cost
            </h3>

            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <textarea
                  placeholder="Message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>GET IT NOW</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
