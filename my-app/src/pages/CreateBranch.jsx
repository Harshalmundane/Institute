import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CreateBranch = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [branchData, setBranchData] = useState({
    branchName: '',
    officeType: '',
    address: '',
    mobile: '',
    email: '',
    branchImageFile: null,   // for new file upload
    branchImage: '',         // for existing image URL
  });

  const [previewImage, setPreviewImage] = useState(null);

  // Fetch existing branch data when editing
  useEffect(() => {
    if (isEdit && id) {
      const fetchBranchData = async () => {
        try {
          const res = await fetch(`http://localhost:5000/api/branch/${id}`);
          if (!res.ok) throw new Error('Failed to fetch branch data');
          const data = await res.json();

          setBranchData({
            branchName: data.branchName || '',
            officeType: data.officeType || '',
            address: data.address || '',
            mobile: data.mobile || '',
            email: data.email || '',
            branchImageFile: null,
            branchImage: data.branchImage || '',
          });
          setPreviewImage(data.branchImage || null);
        } catch (error) {
          console.error('Error fetching branch data:', error);
          alert('Error fetching branch data');
        }
      };

      fetchBranchData();
    }
  }, [isEdit, id]);

  // Handle input text changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBranchData((prev) => ({
        ...prev,
        branchImageFile: file,
        branchImage: '', // Clear existing URL if uploading new file
      }));
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  // Handle form submit for both create & update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append('branchName', branchData.branchName);
      formData.append('officeType', branchData.officeType);
      formData.append('address', branchData.address);
      formData.append('mobile', branchData.mobile);
      formData.append('email', branchData.email);

      if (branchData.branchImageFile) {
        formData.append('branchImage', branchData.branchImageFile);
      }

      const url = isEdit
        ? `http://localhost:5000/api/branch/${id}`
        : 'http://localhost:5000/api/branch';

      const method = isEdit ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (response.ok) {
        alert(isEdit ? 'Branch Updated Successfully' : 'Branch Created Successfully');
        if (!isEdit) {
          setBranchData({
            branchName: '',
            officeType: '',
            address: '',
            mobile: '',
            email: '',
            branchImageFile: null,
            branchImage: '',
          });
          setPreviewImage(null);
        }
        navigate('/admin'); // or wherever you want to go after success
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Error occurred while submitting');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('Network error while submitting');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-2xl space-y-6"
        encType="multipart/form-data"
      >
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
          {isEdit ? 'Edit Branch' : 'Create New Branch'}
        </h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="branchName" className="block font-medium text-gray-700 mb-1">
              Branch Name
            </label>
            <input
              type="text"
              id="branchName"
              name="branchName"
              placeholder="Enter branch name"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white/80 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              value={branchData.branchName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="officeType" className="block font-medium text-gray-700 mb-1">
              Office Type
            </label>
            <input
              type="text"
              id="officeType"
              name="officeType"
              placeholder="E.g., Regional, Main, Satellite"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white/80 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              value={branchData.officeType}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="address" className="block font-medium text-gray-700 mb-1">
              Full Address
            </label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter full address"
              rows="3"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white/80 backdrop-blur-md resize-y focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              value={branchData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="mobile" className="block font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              id="mobile"
              name="mobile"
              placeholder="Enter mobile number"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white/80 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              value={branchData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-white/80 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              value={branchData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="branchImage" className="block font-medium text-gray-700 mb-1">
              Upload Branch Image
            </label>
            <input
              type="file"
              id="branchImage"
              name="branchImage"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full rounded-xl border border-gray-200 px-4 py-2.5 bg-white/80 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
              required={!isEdit} // required only on create
            />
            {previewImage && (
              <img
                src={previewImage}
                alt="Branch Preview"
                className="mt-4 w-48 h-48 object-cover rounded-lg shadow-md"
              />
            )}
          </div>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            {isEdit ? 'Update Branch' : 'Create Branch'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBranch;
