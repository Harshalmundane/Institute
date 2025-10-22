import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CourseDetails() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/courses/${courseId}`);
        const data = await response.json();
        setCourse(data);
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );

  if (!course)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-gray-600">Course not found</p>
      </div>
    );

  const tabs = ["Overview", "Course Content", "Details", "Instructor", "Reviews"];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-indigo-700 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-bold leading-tight sm:text-4xl sm:truncate">
                {course.courseName}
              </h1>
              <p className="mt-2 text-indigo-100">
                {course.duration} • {course.courseMode}
              </p>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-indigo-700 bg-white hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {/* Overview Tab */}
          {activeTab === "Overview" && (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">Course Overview</h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">What you'll learn in this program</p>
              </div>
              <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                <div className="sm:divide-y sm:divide-gray-200">
                  <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Curriculum</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{course.curriculum}</dd>
                  </div>
                  <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Program Structure</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                      <ul className="space-y-3">
                        {course.programStructure.split(",").map((item, index) => (
                          <li key={index} className="flex items-start">
                            <svg
                              className="flex-shrink-0 h-5 w-5 text-indigo-500 mt-0.5 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{item.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Career Support</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          "Dedicated placement drives for our learners",
                          "1:1 mock interviews with industry experts",
                          "Career mentorship with industry experts",
                          "Access to 150+ job postings every month",
                          "Personalised resume & LinkedIn review",
                          "Break into in-demand Data Science roles",
                        ].map((item, index) => (
                          <li key={index} className="flex items-start">
                            <svg
                              className="flex-shrink-0 h-5 w-5 text-indigo-500 mt-0.5 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Course Content Tab */}
          {activeTab === "Course Content" && (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">Course Content</h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Detailed breakdown of what you'll learn</p>
              </div>
              <div className="border-t border-gray-200">
                <ul className="divide-y divide-gray-200">
                  {course.courseDescription.split(",").map((content, index) => (
                    <li
                      key={index}
                      className="px-4 py-4 hover:bg-gray-50 transition duration-150 ease-in-out"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-indigo-600 bg-indigo-50 rounded-full h-8 w-8 flex items-center justify-center mr-3">
                            {index + 1}
                          </span>
                          <p className="text-sm text-gray-900">{content.trim()}</p>
                        </div>
                        <svg
                          className="h-5 w-5 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14m7-7H5" />
                        </svg>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Details Tab */}
          {activeTab === "Details" && (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <h2 className="text-lg leading-6 font-medium text-gray-900">Course Details</h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">More information about the course</p>
              </div>
              <div className="border-t border-gray-200">
                <dl className="divide-y divide-gray-200">
                  <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Course Mode</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{course.courseMode}</dd>
                  </div>
                  <div className="px-4 py-4 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Duration</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{course.duration}</dd>
                  </div>
                 
                </dl>
              </div>
            </div>
          )}

          {/* Instructor Tab */}
          {activeTab === "Instructor" && (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg p-8">
              {course.facultyDetails && course.facultyDetails.length > 0 ? (
                <div className="sm:flex sm:items-center">
                  
                  <div className="mt-4 sm:mt-0 sm:ml-6">
                    <h3 className="text-xl font-semibold leading-7 text-gray-900">{course.facultyDetails[0].name}</h3>
                    <p className="text-gray-500 mt-1">{course.facultyDetails[0].designation}</p>
                    <p className="text-gray-500 mt-1">{course.facultyDetails[0].feature}</p>
                    <p className="mt-4 text-gray-700">{course.facultyDetails[0].educator}</p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500">No instructor info available.</p>
              )}
            </div>
          )}

          {/* Reviews Tab */}
          {/* Reviews Tab */}
          {activeTab === "Reviews" && (
            <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Student Reviews</h2>
              {course.studentReviews && course.studentReviews.length > 0 ? (
                <ul className="space-y-6">
                  {course.studentReviews.map((review, idx) => (
                    <li key={idx} className="border rounded-lg p-4 flex items-center space-x-4">
                      <img
                        src={review.image}
                        alt={`${review.name} photo`}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-gray-900 font-semibold">{review.name}</p>
                        <p className="mt-1 text-gray-600">{review.review}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No reviews yet.</p>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
