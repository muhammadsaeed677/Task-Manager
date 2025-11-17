import React, { useRef, useState } from "react";
import { LuUser, LuUpload, LuTrash } from "react-icons/lu";

const ProfilePhotoSelector = ({ image, setimage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setpreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setimage(file);
      const preview = URL.createObjectURL(file);
      setpreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setimage(null);
    setpreviewUrl(null);
  };

  const OnChoosefile = () => {
    inputRef.current.click();
  };

  return (
    
    <div className="flex flex-col items-center mt-6 space-y-4">
      <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
          Create Account
        </h2>
      {/* Profile Photo Display */}
      <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center relative">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Profile Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <LuUser className="text-gray-500" size={60} />
        )}
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={inputRef}
        accept="image/*"
        className="hidden"
        onChange={handleImageChange}
      />

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={OnChoosefile}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
        >
          <LuUpload size={18} /> Upload
        </button>

        {previewUrl && (
          <button
            onClick={handleRemoveImage}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
          >
            <LuTrash size={18} /> Remove
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfilePhotoSelector;
