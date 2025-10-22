import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { Star, Calendar, MapPin, Trophy } from "lucide-react";
import sir from '../img/Aniruddha Kalbande.png'

export default function CourseLandingPage() {
  const { courseId } = useParams(); // get course id from route param
  const [course, setCourse] = useState(null); // store whole course data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCourse() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`http://localhost:5000/api/courses/${courseId}`);
        if (!response.ok) {
          throw new Error("Failed to fetch course data");
        }
        const data = await response.json();
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourse();
  }, [courseId]);

  if (loading) return <div className="text-center mt-20 text-white">Loading course details...</div>;
  if (error) return <div className="text-center mt-20 text-red-500">Error: {error}</div>;
  if (!course) return <div className="text-center mt-20 text-white">No course found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-purple-600">
      {/* Header Section */}
      <div className="container mx-auto px-4 pt-12 pb-8">
        {/* Top Badge */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">C</span>
              </div>
              <span className="font-medium">Most Convenient</span>
            </div>

            <div className="flex items-center space-x-1">
              <span className="font-bold">4.76</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                ))}
              </div>
            </div>

            <span className="text-gray-600">210 Successful Batches</span>
            <span className="text-gray-600">926 students certified</span>
          </div>
        </div>

        {/* Main Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {course.courseName}
          </h1>

          <p className="text-white/90 text-lg max-w-3xl mx-auto mb-6">
            {course.
              courseDescription}
          </p>

          {/* Course Info */}
          <div className="flex flex-wrap justify-center items-center space-x-6 text-white/90">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Part Time - 24 Weeks</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Online</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>100% Placement Opportunities Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 pb-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Card - Apply Now */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl p-6 shadow-xl">
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl mb-4 hover:from-blue-700 hover:to-purple-700 transition-all">
                Apply Now
              </button>

              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-1 text-orange-500">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm font-medium">Job Opportunities Guarantee</span>
                  <Trophy className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">6 Months</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Enrolled</span>
                  <span className="font-medium">758+</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Mode</span>
                  <span className="font-medium">{course.
courseMode}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Skill Level</span>
                  <span className="font-medium">Basic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:w-2/3">
            {/* Navigation Tabs */}
            <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 mb-8">
              <div className="flex">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium">Overview</button>
                <button className="text-gray-600 px-6 py-3 rounded-full font-medium hover:text-gray-800">
                  Course curriculum
                </button>
                <button className="text-gray-600 px-6 py-3 rounded-full font-medium hover:text-gray-800">
                  Program Structure
                </button>
                <button className="text-gray-600 px-6 py-3 rounded-full font-medium hover:text-gray-800">
                  Instructor
                </button>
                <button className="text-gray-600 px-6 py-3 rounded-full font-medium hover:text-gray-800">Review</button>
              </div>
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h2>
              <p className="text-gray-600 leading-relaxed">
                Are you ready to embark on a transformative journey into the world of data science and analytics? Look
                no further than Fireblaze, your gateway to unlocking the power of data-driven decision-making. Our
                comprehensive 5-month bootcamp is designed to equip you with the skills, knowledge, and confidence to
                excel in the dynamic field of data science.
              </p>
            </div>

            {/* Course Content */}

            <div className="bg-white rounded-2xl p-8 mt-10 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
              <p className="text-gray-600 leading-relaxed">
                {course.
                  curriculum}
              </p>
            </div>

            {/*  */}

            <div className="bg-white rounded-2xl p-8 mt-10 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Program Structure</h2>
              <p className="text-gray-600 leading-relaxed">
                {course.
                  programStructure}
              </p>
            </div>


            {/*  */}
            <div className="bg-white rounded-2xl p-8 mt-10 shadow-xl">
              {/* Header */}
              <h1 className="text-xl font-bold text-blue-900 mb-4">Program Director</h1>

              <div className="flex flex-col md:flex-row items-center md:items-start">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-yellow-400 rounded-full flex items-center justify-center mb-4 md:mb-0 md:mr-6 overflow-hidden">
                  <img
                    src={sir}
                    alt="Uploaded"
                    className="object-cover w-full h-full rounded-full"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  {/* Name */}
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">Mr. Aniruddha Kalbande</h2>

                  {/* Title */}
                  <p className="text-orange-500 font-semibold mb-2">Founder and Lead Data Scientist</p>

                  {/* Stats */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center">
                      <span className="text-orange-500 mr-1">★</span>
                      <span className="text-gray-600">30,000+ LinkedIn</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-orange-500 mr-1">★</span>
                      <span className="text-gray-600">4.4 Rating</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-orange-500 mr-1">★</span>
                      <span className="text-gray-600">20,000+ Students</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-orange-500 mr-1">★</span>
                      <span className="text-gray-600">10,000+ hrs delivered</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mb-4">
                    Aniruddha is a brilliant educator, who has spent last 10 years working and training learners in the world of data science and artificial intelligence.
                  </p>

                  {/* Social Media Icons */}

                </div>
              </div>
            </div>

            {/* Featured review */}
            {/* Student Reviews Section */}
            {course.studentReviews?.length > 0 && (
              <div className="bg-white rounded-2xl p-8 mt-10 shadow-xl">
                {/* Header */}
                <h1 className="text-xl font-bold text-blue-900 mb-6">Featured Reviews</h1>

                {course.studentReviews.map((review, index) => (
                  <div
                    key={review._id}
                    className={`flex items-start ${index !== course.studentReviews.length - 1 ? "mb-6 border-b border-gray-200 pb-6" : ""}`}
                  >
                    {/* Reviewer Image */}
                    <div className="w-16 h-16 rounded-md overflow-hidden mr-4">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Review Content */}
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-800">{review.name}</h2>
                      <div className="flex items-center my-1">
                        <span className="text-yellow-500">★★★★★</span>
                      </div>
                      <p className="text-gray-600">{review.review}</p>
                      <div className="flex gap-3 mt-3">
                        <span className="text-gray-400 border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center">👍</span>
                        <span className="text-gray-400 border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center">👎</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>


  )
}
