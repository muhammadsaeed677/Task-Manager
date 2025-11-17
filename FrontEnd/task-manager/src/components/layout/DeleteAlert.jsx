import React from 'react';

const DeleteAlert = ({ content, onDelete, onClose }) => {
  return (
    <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Confirmation</h3>
      <p className="text-gray-600 mb-6">{content}</p>
      <div className="flex justify-end gap-3">
        
        <button
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default DeleteAlert;