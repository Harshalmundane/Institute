import React from "react";
import { Loader2, Trash2, Edit, MapPin, Phone, Mail } from "lucide-react";

const BranchCard = ({ branches, onEdit, onDelete, deletingId, baseUrl = "http://localhost:5000" }) => {
  if (!branches || branches.length === 0) {
    return <p className="text-gray-500 text-center py-8">No branches found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {branches.map((branch) => {
        const isDeleting = deletingId === branch._id;
        const imagePath = branch.branchImage;
        const normalizedPath = imagePath ? imagePath.replace(/\\/g, '/') : null;
        const imageSrc = normalizedPath ? `${baseUrl}/${normalizedPath}` : "/placeholder.svg?height=192&width=384";
        
        // Debug: Log image src for this branch
        console.log(`Rendering BranchCard for "${branch.branchName}": Image src = ${imageSrc}`);

        return (
          <div
            key={branch._id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
          >
            {/* Branch Image */}
            <div className="h-48 relative bg-gray-100">
              <img
                src={imageSrc}
                alt={branch.branchName}
                className="object-cover w-full h-full"
                onLoad={() => console.log(`✅ Image loaded successfully for branch "${branch.branchName}": ${imageSrc}`)}
                onError={(e) => {
                  console.error(`❌ Image failed to load for branch "${branch.branchName}": ${imageSrc}`);
                  e.target.src = "/placeholder.svg?height=192&width=384";
                }}
              />
            </div>

            {/* Content */}
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900 leading-tight">
                  {branch.branchName}
                </h2>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium capitalize whitespace-nowrap">
                  {branch.officeType}
                </span>
              </div>

              <div className="space-y-2 text-gray-600 text-sm mb-4">
                <p className="flex items-start leading-relaxed">
                  <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  {branch.address}
                </p>
                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="font-medium">{branch.mobile}</span>
                </p>
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="font-medium">{branch.email}</span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between pt-4 border-t mt-auto">
                <button
                  onClick={() => onEdit(branch)}
                  className="text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md transition-colors flex items-center gap-1"
                  disabled={isDeleting}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => onDelete(branch._id)}
                  className="text-sm text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md transition-colors flex items-center gap-1"
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BranchCard;