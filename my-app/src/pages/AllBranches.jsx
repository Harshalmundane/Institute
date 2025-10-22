import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AllBranches = () => {
  const navigate = useNavigate();
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const baseUrl = 'http://localhost:5000';

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/branches");
        setBranches(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching branches:", error);
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-xl font-semibold text-gray-600">Loading branches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-indigo-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="mb-12 inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm text-indigo-600 hover:text-indigo-800 font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 border border-indigo-200/50"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <header className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
            Our Campuses Nationwide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our network of state-of-the-art learning centers across India
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {branches.map((branch) => {
            const imagePath = branch.branchImage;
            const normalizedPath = imagePath ? imagePath.replace(/\\/g, '/') : null;
            const imageSrc = normalizedPath ? `${baseUrl}/${normalizedPath}` : "/placeholder.svg?height=208&width=384";

            return (
              <article
                key={branch._id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-200/50 hover:border-indigo-300/70 flex flex-col group"
              >
                {/* Image */}
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={imageSrc}
                    alt={`${branch.branchName} campus`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-110 contrast-110"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "/placeholder.svg?height=208&width=384";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="p-8 flex flex-col flex-grow relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                        {branch.branchName}
                      </h3>
                      <p className="text-indigo-600 font-semibold mt-1">{branch.officeType}</p>
                    </div>
                    <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md select-none">
                      {branch.address?.split(",").slice(-1)[0].trim() || "India"}
                    </span>
                  </div>

                  <address className="not-italic text-gray-600 mb-6 text-sm leading-relaxed">
                    <p className="flex items-start">
                      <svg className="w-5 h-5 mr-3 mt-0.5 text-gray-400 flex-shrink-0 group-hover:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="group-hover:text-gray-800 transition-colors">{branch.address}</span>
                    </p>
                  </address>

                  <div className="mt-auto border-t border-gray-100 pt-6 space-y-4">
                    <p className="flex items-center text-gray-600 text-sm hover:text-indigo-600 transition-colors cursor-pointer">
                      <svg className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {branch.mobile}
                    </p>

                    <p className="flex items-center text-gray-600 text-sm hover:text-indigo-600 transition-colors cursor-pointer">
                      <svg className="w-5 h-5 mr-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {branch.email}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AllBranches;