import React, { useState, useEffect } from "react";
import CourseCard from "../component/CourseCard";
import BranchCard from "../component/BranchCard";
import Features from "../component/Fetures"; // Import the Features component
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("courses");
  const [user, setUser] = useState({
    fullName: "",
    emailAddress: "",
    role: "",
  });
  const [courses, setCourses] = useState([]);
  const [branches, setBranches] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [deletingId, setDeletingId] = useState(null);
  const navigate = useNavigate();
  const baseUrl = "http://localhost:5000"; // Centralized base URL for images

  useEffect(() => {
    const fetchUserData = () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) {
          setUser(storedUser);
        } else {
          navigate("/login");
          toast.warning("Please login to access dashboard");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        toast.error("Failed to load user data");
      }
    };

    const fetchCourses = async () => {
      try {
        const response = await fetch(`${baseUrl}/api/courses`);
        const data = await response.json();
        console.log("Raw courses data from API:", data); // Debug: Log raw API response
        const mappedCourses = data.map((course) => {
          // Normalize courseImages: handle both array and string cases
          let imagePath = null;
          if (course.courseImages) {
            if (Array.isArray(course.courseImages) && course.courseImages.length > 0) {
              imagePath = course.courseImages[0];
            } else if (typeof course.courseImages === "string" && course.courseImages.trim()) {
              imagePath = course.courseImages;
            }
          }
          const normalizedPath = imagePath ? imagePath.replace(/\\/g, "/") : null;
          const fullImageUrl = normalizedPath ? `${baseUrl}/${normalizedPath}` : null;

          const mapped = {
            ...course,
            title: course.courseName,
            description: course.courseDescription,
            // Preserve original but add pre-constructed URL for reliability
            courseImages: imagePath ? [imagePath] : [],
            imageSrc: fullImageUrl, // Pre-compute for CourseCard to use directly
          };
          // Debug: Log image paths for each course
          if (fullImageUrl) {
            console.log(`Course ${mapped.courseName} image path:`, imagePath);
            console.log(`Generated full URL for course ${mapped.courseName}:`, fullImageUrl);
          }
          return mapped;
        });
        console.log("Mapped courses with images:", mappedCourses); // Debug: Log processed courses
        setCourses(mappedCourses);
      } catch (error) {
        console.error("Error fetching courses:", error);
        toast.error("Failed to load courses");
      }
    };

    const fetchBranches = async () => {
      try {
        const response = await fetch(`${baseUrl}/api/branches`);
        const data = await response.json();
        console.log("Raw branches data from API:", data); // Debug: Log raw API response
        // Normalize branchImage if needed (assuming string, but handle array for consistency)
        const processedBranches = data.map((branch) => {
          let imagePath = null;
          if (branch.branchImage) {
            if (Array.isArray(branch.branchImage)) {
              imagePath = branch.branchImage[0] || null;
            } else if (typeof branch.branchImage === "string") {
              imagePath = branch.branchImage;
            }
          }
          const normalizedPath = imagePath ? imagePath.replace(/\\/g, "/") : null;
          const fullImageUrl = normalizedPath ? `${baseUrl}/${normalizedPath}` : null;

          return {
            ...branch,
            // Add pre-constructed URL for BranchCard (adjust BranchCard to use branch.imageSrc if needed)
            imageSrc: fullImageUrl,
          };
        });
        // Debug: Log image paths for each branch
        processedBranches.forEach((branch) => {
          if (branch.imageSrc) {
            console.log(`Branch ${branch.branchName} image path:`, branch.branchImage);
            console.log(`Generated full URL for branch ${branch.branchName}:`, branch.imageSrc);
          }
        });
        console.log("Processed branches with images:", processedBranches); // Debug: Log processed branches
        setBranches(processedBranches);
      } catch (error) {
        console.error("Error fetching branches:", error);
        toast.error("Failed to load branches");
      }
    };

    fetchUserData();
    fetchCourses();
    fetchBranches();
  }, [navigate, baseUrl]);

  const handleDeleteCourse = async (courseId) => {
    setDeletingId(courseId);
    try {
      const response = await fetch(`${baseUrl}/api/courses/${courseId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete course");
      }

      setCourses((prevCourses) => prevCourses.filter((course) => course._id !== courseId));
      toast.success("Course deleted successfully!", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Delete course error:", error);
      toast.error(error.message || "Failed to delete course", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteBranch = async (branchId) => {
    setDeletingId(branchId);
    try {
      const response = await fetch(`${baseUrl}/api/branch/${branchId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete branch");
      }

      setBranches((prevBranches) => prevBranches.filter((branch) => branch._id !== branchId));
      toast.success("Branch deleted successfully!", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } catch (error) {
      console.error("Delete branch error:", error);
      toast.error(error.message || "Failed to delete branch", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleEditCourse = async (course) => {
    try {
      navigate(`/edit-course/${course._id}`, { state: { course } });
    } catch (error) {
      console.error("Error navigating to edit course:", error);
      toast.error("Failed to load edit course page");
    }
  };

  const handleEditBranch = async (branch) => {
    try {
      navigate(`/edit-branch/${branch._id}`, { state: { branch } });
    } catch (error) {
      console.error("Error navigating to edit branch:", error);
      toast.error("Failed to load edit branch page");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
    toast.success("Logged out successfully");
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBranches = branches.filter(
    (branch) =>
      branch.branchName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      branch.address?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-900 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-white font-extrabold text-2xl tracking-tight">
                Fireblaze
              </span>
              <div className="hidden md:flex ml-10 space-x-3">
                {["courses", "centers", "features"].map((tab) => ( // Removed "Home" to avoid empty state; add if needed
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeTab === tab
                        ? "bg-white text-indigo-900 shadow-md"
                        : "text-indigo-100 hover:text-white hover:bg-indigo-700/50 backdrop-blur-sm"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
                <button
                  onClick={() => navigate("/")}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 text-indigo-100 hover:text-white hover:bg-indigo-700/50 backdrop-blur-sm"
                >
                  Home
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={handleLogout}
                className="text-indigo-100 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700/50 transition-all duration-300 backdrop-blur-sm"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Admin Info Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl mb-8 border border-gray-100/50">
          <div className="px-6 py-4 border-b bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-2xl">
            <h2 className="text-xl font-semibold text-gray-900">Admin Profile</h2>
          </div>
          <div className="px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-2xl font-bold flex items-center justify-center shadow-md">
              {user.fullName?.charAt(0) || "A"}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {user.fullName || "Administrator"}
              </h3>
              <p className="text-sm text-gray-600">{user.emailAddress}</p>
              <span className="inline-block px-3 py-1 mt-2 text-xs font-medium bg-indigo-100 text-indigo-900 rounded-full">
                {user.role || "Administrator"}
              </span>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm w-full transition-all duration-300"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === "courses" && (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2 border-indigo-100">
              Courses
            </h2>
            <div className="mb-6">
              <button
                onClick={() => navigate("/add-course")}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Add Course
              </button>
            </div>

            <CourseCard
              courses={filteredCourses}
              onEdit={handleEditCourse}
              onDelete={handleDeleteCourse}
              baseUrl={baseUrl} // Pass base URL for image paths
            />
          </>
        )}

        {activeTab === "centers" && (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2 border-indigo-100">
              Branches
            </h2>
            <div className="mb-6">
              <button
                onClick={() => navigate("/add-branch")}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Add Branch
              </button>
            </div>

            <BranchCard
              branches={filteredBranches}
              onEdit={handleEditBranch}
              onDelete={handleDeleteBranch}
              deletingId={deletingId} // Pass deletingId prop
              baseUrl={baseUrl} // Pass base URL for image paths
            />
          </>
        )}

        {activeTab === "features" && (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b pb-2 border-indigo-100">
              Features
            </h2>
            <Features />
          </>
        )}

        {activeTab === "Home" && (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Welcome to Admin Dashboard</h2>
            <p className="text-gray-600">Select a tab above to manage content.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;