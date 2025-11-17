import React from "react";

function Authlayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Outer container centers everything */}
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8 flex flex-col justify-center">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Task Manager
        </h1>
        {children}
      </div>
    </div>
  );
}

export default Authlayout;
