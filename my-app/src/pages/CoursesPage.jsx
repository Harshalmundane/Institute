import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CoursesPage = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const baseUrl = 'http://localhost:5000';

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/courses");
                if (!response.ok) throw new Error("Failed to fetch courses");
                const data = await response.json();
                setCourses(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    if (loading) return <div className="text-center mt-16">Loading courses...</div>;
    if (error) return <div className="text-center mt-16 text-red-500">Error: {error}</div>;

    return (
        <div className="py-16 px-6 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 flex items-center text-indigo-600 hover:text-indigo-800"
                >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Home
                </button>

                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">All Our Programs</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Choose from our comprehensive catalog of career-transforming programs
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {courses.map((course) => {
                        const imagePath = course.courseImages?.[0];
                        const normalizedPath = imagePath ? imagePath.replace(/\\/g, '/') : null;
                        const imageSrc = normalizedPath ? `${baseUrl}/${normalizedPath}` : "/placeholder.svg?height=192&width=384";

                        return (
                            <div
                                key={course._id}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow hover:-translate-y-1"
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={imageSrc}
                                        alt={course.courseName}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.src = "/placeholder.svg?height=192&width=384";
                                        }}
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="text-xl font-bold text-gray-800">{course.courseName}</h4>
                                        <span
                                            className={`${
                                                course.courseMode.toLowerCase() === "online"
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-purple-100 text-purple-800"
                                            } text-xs font-medium px-2.5 py-0.5 rounded`}
                                        >
                                            {course.courseMode}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mb-4">{course.courseDescription}</p>
                                    <div className="flex justify-between items-center text-sm text-gray-500">
                                        <span>⏱️ {course.duration}</span>
                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/course/${course._id}`
                                                )
                                            }
                                            className="text-indigo-600 hover:text-indigo-800 font-medium"
                                        >
                                            View Details →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CoursesPage;