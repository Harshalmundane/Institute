
import { Heart, FileText, MessageSquare, Users, Target, Award, Shield, TrendingUp, Handshake } from "lucide-react"

import {  Phone, MapPin } from "lucide-react"

import akImage from '../img/ak.png';
import journey from '../img/journey.png';
import ak1 from '../img/ak1.png'
export default function About() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-8 lg:py-16">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
                    {/* Left side - Image collage */}
                    <div className="relative">
                        <img
                            src={akImage}
                            alt="Fireblaze AI School - Professional training and award ceremonies"
                            className="w-full h-auto object-cover rounded-lg"
                        />

                    </div>

                    {/* Right side - Content */}
                    <div className="space-y-6">
                        {/* Header tag */}
                        <div className="inline-block">
                            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                                What is Fireblaze AI School
                            </span>
                        </div>

                        {/* Main heading */}
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            Know About <span className="text-gray-800">Fireblaze AI School</span>
                        </h1>

                        {/* Description */}
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Fireblaze AI School is India's premier technology and business education institute, empowering learners
                            with cutting-edge skills in Data Science, Data Analytics, Artificial Intelligence, Full Stack Development,
                            Cloud Computing, Salesforce Development, and Digital Marketing. Established with a vision to bridge the
                            industry-academia gap, we are committed to transforming careers and shaping future-ready professionals.
                        </p>

                        {/* Features */}
                        <div className="space-y-6 pt-4">
                            {/* Feature 1 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                        <Heart className="w-6 h-6 text-pink-600" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Comprehensive Course Offerings</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        Fireblaze AI School offers a wide range of tech-focused courses including Data Science, Artificial
                                        Intelligence, Full Stack Development, Salesforce Development, Digital Marketing, and more,
                                        positioning it as a versatile tech education provider.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-blue-600" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Multiple Learning Centers</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        The school has established a strong presence across India with centers in Nagpur ( Mate Square,
                                        Sadar, and Nandanvan), Pune (Dhale Patil Road, Baner), and Hyderabad (Kukadpally).
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                        <MessageSquare className="w-6 h-6 text-orange-600" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Career-Focused, Industry-Led Trainings</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        Fireblaze AI School delivers practical, job-ready skills through programs designed and taught by
                                        industry experts, ensuring learners are prepared for real-world careers.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="min-h-screen bg-white">
            

                {/* Our Journey Section */}
                <div className="bg-gray-50 py-16 mt-16">
                    <div className="container mx-auto px-4">
                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
                            {/* Left side - Content */}
                            <div className="space-y-6">
                                {/* Header tag */}
                                <div className="inline-block">
                                    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                                        3 Years Strong Legacy
                                    </span>
                                </div>

                                {/* Heading */}
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">Our Journey</h2>

                                {/* Description */}
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p>
                                        Fireblaze AI School was established in 2017 with a singular and unwavering mission: To empower one
                                        determined student to secure their dream job in tech. Inspired by that first success, we soon guided a
                                        batch of 10 learners to rewarding careers. Today, our commitment and passion have enabled us to
                                        support over 50,000+ learners in achieving their career goals in technology and business.
                                    </p>
                                    <p>
                                        From our humble beginnings in Nagpur, we have expanded to three company-owned learning centers in the
                                        city (Mate Square, Sadar, and Nandanvan), a thriving franchise in Hyderabad, and a growing presence in
                                        Pune (Baner). Our journey reflects our unwavering commitment to our focus on quality education,
                                        real-world skills, and industry-led training that transforms lives and careers.
                                    </p>
                                </div>
                            </div>

                            {/* Right side - Team photo */}
                            <div className="relative">
                                <img
  src={journey}
  alt="Fireblaze AI School - Professional training and award ceremonies"
  width={600}
  height={600}
  className="w-full h-auto object-cover rounded-lg"
/>

                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission, Vision, and Values Section */}
                <div className="py-16">
                    <div className="container mx-auto px-4 max-w-7xl">
                        {/* Our Mission */}
                        <div className="mb-16">
                            <div className="inline-block mb-6">
                                <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                                    Our Mission
                                </span>
                            </div>

                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-8">
                                To Supercharge 1 million+ Indian youth with industry relevant tech skills by 2030 through
                            </h2>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-gray-700">Immersive project-based learning</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-gray-700">Corporate-grade training infrastructure</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-gray-700">Direct industry mentorship</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-gray-700">100% job-focused curriculum</span>
                                </div>
                                <div className="flex items-center space-x-3 md:col-span-2 lg:col-span-1">
                                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    <span className="text-gray-700">Scaling India into global hub for skilled tech talent</span>
                                </div>
                            </div>
                        </div>

                        {/* Our Vision and Core Values Grid */}

                        <div className="flex flex-col space-y-12">
                            {/* Our Vision */}
                            <div>
                                <div className="inline-block mb-6">
                                    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                                        Our Vision
                                    </span>
                                </div>

                                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
                                    To become the world's most trusted tech career launchpad, where every learner, regardless of background, can
                                    master cutting-edge technologies and thrive in the digital economy.
                                </h3>
                            </div>

                            {/* Our Core Values */}
                            <div>
                                <div className="inline-block mb-6">
                                    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wide">
                                        Our Core Values
                                    </span>
                                </div>

                                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-6">
                                    At Fireblaze AI School, our core values are the foundation of everything we do. They guide our mission
                                    to empower learners and drive excellence in tech education.
                                </h3>

                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <Award className="w-5 h-5 text-yellow-600" />
                                        <span className="text-gray-700">Excellence</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Users className="w-5 h-5 text-blue-600" />
                                        <span className="text-gray-700">Student-Centric Approach</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Shield className="w-5 h-5 text-green-600" />
                                        <span className="text-gray-700">Integrity & Transparency</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Handshake className="w-5 h-5 text-purple-600" />
                                        <span className="text-gray-700">Industry Collaboration</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <TrendingUp className="w-5 h-5 text-orange-600" />
                                        <span className="text-gray-700">Continuous Improvement</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <Target className="w-5 h-5 text-red-600" />
                                        <span className="text-gray-700">Commitment to Excellence</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-0 max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Left side - Founder Photo */}
          <div className="relative bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center p-8 lg:p-16">
            <div className="relative">
              <img
  src={ak1}
  alt="Aniruddha Kalbande - Founder of Fireblaze AI School"
  width={500}
  height={600}
  className="w-full h-auto object-cover"
/>

            </div>
          </div>

          {/* Right side - Content */}
          <div className="p-8 lg:p-16 flex flex-col justify-center space-y-8">
            {/* Main heading */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-2">
                {"I'm "}
                <span className="text-purple-600">Aniruddha Kalbande</span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">The Founder Of Fireblaze AI School.</h2>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              Aniruddha is a serial entrepreneur and trainer. He is reskilling and upskilling students, working
              professionals, and freshers from across the Globe in the field of Data Science, Machine Learning, and
              Artificial Intelligence 🚀
            </p>

            {/* Contact Information */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700 font-medium">Founder & Chief Executive Officer</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700">+01910203040</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-gray-700">Maharashtra, India</span>
              </div>
            </div>

            {/* Signature */}
           
          </div>
        </div>
      </div>
    </div>
            </div>
        </div>
    )
}
