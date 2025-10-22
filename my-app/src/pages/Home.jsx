import React, { useEffect, useState } from "react";
import fireblazeLogo from '../assets/fireblaze.jpg';
import { Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


export default function LandingPage() {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [branches, setBranches] = useState([]);
    const baseUrl = 'http://localhost:5000';

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/featured');
                setCourses(response.data);
            } catch (error) {
                console.error("Error fetching featured courses:", error);
            }
        };

        fetchCourses();
    }, []);

    useEffect(() => {
        const fetchBranches = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/branch/featured');
                setBranches(response.data);
            } catch (error) {
                console.error("Error fetching featured courses:", error);
            }
        };

        fetchBranches();
    }, []);

    return (
        <div className="bg-white text-gray-800 font-sans overflow-x-hidden">
            {/* Navbar - Enhanced with subtle glassmorphism and smooth scroll */}
            <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center space-x-3">
                            <img src={fireblazeLogo} alt="Logo" className="w-10 h-10 rounded-xl shadow-md" />
                            <h1 className="text-2xl font-black text-black uppercase tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                FIREBLAZE
                            </h1>

                            <nav className="hidden md:flex space-x-10 ml-12">
                                <Link 
                                    to="/courses" 
                                    className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group"
                                >
                                    Courses
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                                <Link 
                                    to="/partners" 
                                    className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group"
                                >
                                    Partners
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                                <Link 
                                    to="/about" 
                                    className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group"
                                >
                                    About
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                                <Link 
                                    to="/contact" 
                                    className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group"
                                >
                                    Contact
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                                <Link 
                                    to="/hire_us" 
                                    className="text-gray-700 hover:text-indigo-600 transition-all duration-300 font-semibold relative group"
                                >
                                    Hire
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                            </nav>
                        </div>
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => navigate('/login')}
                                className="hidden md:block text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer relative group"
                            >
                                Login
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 group-hover:w-full transition-all duration-300"></span>
                            </button>

                            <button
                                onClick={() => navigate('/signup')}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Sign Up
                            </button>

                            <button className="md:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section - Enhanced with parallax-like overlay and better typography */}
            <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 text-white py-32 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="lg:w-1/2">
                        <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
                            Upskill for the Future
                            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">with Job Ready Programs</span>
                        </h2>
                        <p className="text-xl md:text-2xl mb-10 opacity-95 leading-relaxed">Master in-demand skills through comprehensive courses designed with the industry-ready curriculum.</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-gray-900 font-black py-4 px-8 rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                                Explore Programs
                            </button>
                            <button className="bg-transparent/80 backdrop-blur-sm border-2 border-white/70 hover:bg-white/10 font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:border-white">
                                Talk to a Career Expert
                            </button>
                        </div>
                    </div>
                    <div className="hidden lg:block absolute right-0 top-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-70"></div>
                </div>
                {/* Floating particles for modern feel */}
                <div className="absolute top-20 left-10 w-2 h-2 bg-white/20 rounded-full animate-bounce"></div>
                <div className="absolute top-40 right-20 w-4 h-4 bg-yellow-400/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-white/10 rounded-full animate-ping"></div>
            </section>

            {/* Stats Section - Enhanced with icons and animations */}
            <section className="py-20 bg-gradient-to-r from-gray-50 to-indigo-50/30">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "85+", label: "Avg Salary Hike", icon: "💰" },
                            { number: "25+", label: "Highest CTC", icon: "🏆" },
                            { number: "8000+", label: "Certified Students", icon: "🎓" },
                            { number: "200+", label: "Recruiting Partners", icon: "🤝" }
                        ].map((stat, index) => (
                            <div key={index} className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="text-4xl mb-4">{stat.icon}</div>
                                <h3 className="text-4xl font-black text-indigo-700 mb-2">{stat.number}</h3>
                                <p className="text-gray-600 font-medium">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Categories - Enhanced cards with gradient borders and better images */}
            <section id="courses" className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h3 className="text-4xl font-black mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Popular Programs
                        </h3>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Choose from our most sought-after career programs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"> 
                        {courses.map((course, index) => {
                            const imagePath = course.courseImages?.[0];
                            const normalizedPath = imagePath ? imagePath.replace(/\\/g, '/') : null;
                            const imageSrc = normalizedPath ? `${baseUrl}/${normalizedPath}` : "/placeholder.svg?height=192&width=384";

                            return (
                                <div
                                    key={index}
                                    className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-indigo-100/50 hover:border-indigo-200/70"
                                >
                                    <div className="h-48 overflow-hidden relative group-hover:scale-105 transition-transform duration-500">
                                        <img 
                                            src={imageSrc} 
                                            alt={course.courseName}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = "/placeholder.svg?height=192&width=384";
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                    </div>
                                    <div className="p-6 relative z-10">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{course.courseName}</h4>
                                            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                                {course.courseMode}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 mb-4 line-clamp-2">{course.courseDescription}</p>
                                        <div className="flex justify-between items-center text-sm text-gray-500">
                                            <span className="flex items-center">⏱️ {course.duration}</span>
                                            <button
                                                className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 transition-colors"
                                                onClick={() => navigate(`/course/${course._id}`)}
                                            >
                                                View Details <span>→</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-16">
                        <button
                            onClick={() => navigate('/courses')}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2"
                        >
                            View All Programs
                        </button>
                    </div>

                    {/* Popular Institutes - Enhanced with better hover effects */}
                    <div className="mt-24">
                        <h3 className="text-4xl font-black text-center mb-16 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Popular Institutes
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {branches.length === 0 ? (
                                <p className="text-center col-span-full text-gray-500">Loading branches...</p>
                            ) : (
                                branches.map((branch) => {
                                    const branchImagePath = branch.branchImage ? branch.branchImage.replace(/\\/g, '/') : null;
                                    const branchImageSrc = branchImagePath ? `${baseUrl}/${branchImagePath}` : "/placeholder.svg?height=224&width=384";

                                    return (
                                        <div
                                            key={branch._id}
                                            className="group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-indigo-200/70 transform hover:-translate-y-2"
                                        >
                                            <div className="h-64 relative overflow-hidden">
                                                <img
                                                    src={branchImageSrc}
                                                    alt={branch.branchName}
                                                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 filter brightness-110 contrast-110"
                                                    onError={(e) => {
                                                        e.target.src = "/placeholder.svg?height=224&width=384";
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
                                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800">
                                                    {branch.officeType}
                                                </div>
                                            </div>

                                            <div className="p-8">
                                                <h4 className="text-2xl font-black text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                                                    {branch.branchName}
                                                </h4>
                                                <p className="text-indigo-600 font-semibold mb-4">{branch.address}</p>
                                                <div className="space-y-2 text-sm text-gray-600">
                                                    <p><span className="font-medium">Mobile:</span> {branch.mobile}</p>
                                                    <p><span className="font-medium">Email:</span> {branch.email}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="text-center mt-16">
                            <button
                                onClick={() => navigate('/branches')}
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-black text-lg py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2"
                            >
                                Explore All Campuses
                            </button>
                        </div>

                        {/* Institute Image - Enhanced with overlay */}
                        <div className="mt-16 rounded-3xl overflow-hidden shadow-2xl relative">
                            <img
                                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                alt="Our Institute Campus"
                                className="w-full h-96 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            <div className="absolute bottom-8 left-8 text-white">
                                <h4 className="text-3xl font-black mb-2">Our Vibrant Campus</h4>
                                <p className="text-lg opacity-90">Where innovation meets education</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Partners - Enhanced with grayscale to color on hover */}
            <section id="partners" className="py-24 px-6 bg-gradient-to-br from-gray-50 to-indigo-50/20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h3 className="text-5xl font-black mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
                            Our Academic Partners
                        </h3>
                        <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
                            Collaborating with world-class institutions to deliver quality education
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-12 items-center">
                        {["MIT", "Stanford", "IIT Madras", "UT Austin"].map((uni, index) => (
                            <div
                                key={index}
                                className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 flex justify-center items-center h-32 group cursor-pointer transform hover:-translate-y-4"
                            >
                                <p className="font-black text-3xl text-gray-800 group-hover:text-indigo-600 transition-all duration-300 tracking-wide">
                                    {uni}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Previews & Success Stories - Enhanced videos with better layouts and testimonials */}
            <section className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h3 className="text-5xl font-black mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Course Previews & Success Stories
                        </h3>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Experience our transformative learning journey through these previews
                        </p>
                    </div>

                    {/* Video Block 1 - Enhanced with better video styling */}
                    <div className="flex flex-col lg:flex-row items-center gap-12 mb-24">
                        <div className="lg:w-1/2 w-full">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-gradient-to-br from-black to-gray-900 group cursor-pointer">
                                <video
                                    controls
                                    poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                    className="w-full h-full object-cover"
                                >
                                    <source src="" type="video/mp4" />
                                </video>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/30">
                                    <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V9.34a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 w-full">
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50/50 p-8 rounded-3xl border border-indigo-200/50 backdrop-blur-sm">
                                <h4 className="text-3xl font-black mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Course Introduction
                                </h4>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl">
                                        <div className="bg-indigo-500 p-3 rounded-xl flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg">30 Minute Overview</h5>
                                            <p className="text-gray-600">Get acquainted with the course structure and learning outcomes</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl">
                                        <div className="bg-indigo-500 p-3 rounded-xl flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg">Pre-Course Materials</h5>
                                            <p className="text-gray-600">Essential reading to prepare you for the learning journey</p>
                                        </div>
                                    </div>

                                    <div className="pt-6 mt-6 border-t border-indigo-200/50">
                                        <p className="text-xl italic text-gray-700 mb-3">"This introduction completely changed my perspective on data science education."</p>
                                        <p className="font-black text-indigo-600">- Sarah Johnson, Amazon</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Video Block 2 - Similar enhancements */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-12 mb-24">
                        <div className="lg:w-1/2 w-full">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-gradient-to-br from-black to-gray-900 group cursor-pointer">
                                <video
                                    controls
                                    poster="https://images.unsplash.com/photo-1581094794329-c811329e6fea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                    className="w-full h-full object-cover"
                                >
                                    <source src="/videos/course-fundamentals.mp4" type="video/mp4" />
                                </video>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/30">
                                    <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
                                        <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V9.34a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 w-full">
                            <div className="bg-gradient-to-br from-indigo-50 to-purple-50/50 p-8 rounded-3xl border border-indigo-200/50 backdrop-blur-sm">
                                <h4 className="text-3xl font-black mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    Core Fundamentals
                                </h4>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl">
                                        <div className="bg-indigo-500 p-3 rounded-xl flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg">15 Key Concepts</h5>
                                            <p className="text-gray-600">Master the foundational principles of our methodology</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl">
                                        <div className="bg-indigo-500 p-3 rounded-xl flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="font-black text-lg">Skill Development</h5>
                                            <p className="text-gray-600">Progressive exercises to build your capabilities</p>
                                        </div>
                                    </div>

                                    <div className="pt-6 mt-6 border-t border-indigo-200/50">
                                        <p className="text-xl italic text-gray-700 mb-3">"The fundamentals module gave me the confidence to tackle complex problems."</p>
                                        <p className="font-black text-indigo-600">- Michael Chen, Google</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Success Stories - Enhanced with avatars and better spacing */}
                    <div className="mt-20">
                        <h4 className="text-3xl font-black text-center mb-12 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            More Success Stories
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    quote: "I went from unemployed to cloud architect in 9 months thanks to Fireblaze's curriculum.",
                                    name: "Priya Sharma",
                                    role: "Cloud Architect at Microsoft",
                                    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
                                },
                                {
                                    quote: "The career support helped me negotiate a 40% higher salary than I expected.",
                                    name: "Rahul Patel",
                                    role: "Data Engineer at Uber",
                                    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                                },
                                {
                                    quote: "The hands-on projects were exactly what hiring managers wanted to see in my portfolio.",
                                    name: "Aisha Khan",
                                    role: "Machine Learning Engineer at Tesla",
                                    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
                                },
                            ].map((testimonial, index) => (
                                <div
                                    key={index}
                                    className="p-8 rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-50/50 shadow-lg text-gray-800 group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-indigo-200/50"
                                >
                                    <img src={testimonial.avatar} alt={testimonial.name} className="w-16 h-16 rounded-full mx-auto mb-4 shadow-md" />
                                    <p className="italic text-lg mb-6 text-center leading-relaxed">"{testimonial.quote}"</p>
                                    <div className="text-center">
                                        <p className="font-black text-indigo-600">{testimonial.name}</p>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer - Enhanced with better gradients and social links */}
            <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-300 pt-16 pb-12 px-6 relative overflow-hidden">
                {/* Subtle background pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent"></div>
                <div className="max-w-7xl mx-auto relative">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {/* Company Info */}
                        <div className="md:col-span-2">
                            <h4 className="text-white font-black text-3xl mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                                FIREBLAZE
                            </h4>
                            <p className="mb-6 opacity-90 leading-relaxed">We're on a mission to provide transformational learning outcomes to learners' careers.</p>
                            <p className="text-sm opacity-75">2000+ students have subscribed around the world. Don’t be shy — introduce yourself!</p>
                            {/* Social Links */}
                            <div className="flex space-x-4 mt-6">
                                {['linkedin', 'twitter', 'instagram'].map((social) => (
                                    <a key={social} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            {/* Add appropriate icons here */}
                                            <path d="M..." /> {/* Placeholder for icon paths */}
                                        </svg>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <div>
                            <h4 className="text-white font-bold text-xl mb-6">Our Company</h4>
                            <ul className="space-y-3 text-sm">
                                <li><Link to="/about" className="hover:text-white transition-colors block py-1">About Us</Link></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Knowledge Center</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Podcasts</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Academy</a></li>
                            </ul>
                        </div>

                        {/* Useful Links */}
                        <div>
                            <h4 className="text-white font-bold text-xl mb-6">Useful Links</h4>
                            <ul className="space-y-3 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Events</a></li>
                                <li><Link to="/hire_us" className="hover:text-white transition-colors block py-1">Hire From Us</Link></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Admissions Form</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Careers</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Community</a></li>
                                <li><a href="#" className="hover:text-white transition-colors block py-1">Become Instructor</a></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-white font-bold text-xl mb-6">Contact</h4>
                            <ul className="space-y-3 text-sm mb-6">
                                <li><Link to="/contact" className="hover:text-white transition-colors block py-1">Contact Us</Link></li>
                            </ul>
                            <p className="text-sm mb-2 opacity-90">Phone: <a href="tel:+919325013467" className="hover:text-white font-medium">+91 9325 013 467</a></p>
                            <p className="text-sm mb-6 opacity-90">E-mail: <a href="mailto:info@fireblazeaischool.in" className="hover:text-white font-medium">info@fireblazeaischool.in</a></p>

                            {/* Newsletter */}
                            <div>
                                <h5 className="text-white font-semibold mb-4">Newsletter</h5>
                                <form className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
                                    <input
                                        type="email"
                                        placeholder="Enter Your Email Here"
                                        className="h-12 px-4 rounded-xl bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 backdrop-blur-sm border border-white/20 w-full sm:w-auto"
                                    />
                                    <button
                                        type="submit"
                                        className="h-12 px-6 bg-gradient-to-r from-yellow-500 to-orange-500 text-black rounded-xl hover:from-yellow-600 hover:to-orange-600 font-black transition-all duration-300 shadow-lg"
                                    >
                                        Submit
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Footer Bottom */}
                    <div className="border-t border-gray-800/50 mt-16 pt-8 text-center text-sm text-gray-500">
                        <div className="flex flex-wrap justify-center space-x-6 mb-6 gap-4">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
                            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
                            <a href="#" className="hover:text-white transition-colors">Support</a>
                        </div>
                        <p>&copy; {new Date().getFullYear()} Fireblaze. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}