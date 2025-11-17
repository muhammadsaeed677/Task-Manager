import React, { useContext, useState } from "react"; // Fixed: removed 'use' import
import AuthLayout from "../../components/layout/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helpper";
import ProfilePhotoSelector from "../../input/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATH } from "../../utils/apipath";
import { UserContext } from "../../context/UserContext";
import { uploadImage } from "../../utils/uploadimage";

function Signup() {
  const [profilepic, setprofilepic] = useState(null);
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [adminInviteToken, setadminInviteToken] = useState(""); // lowercase 'a'
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [Loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { updateuser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let ProfileImageUrl = '';

    // Basic validation
    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Password cannot be empty.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // If profilepic present
      if (profilepic) {
        try {
          const profilepicres = await uploadImage(profilepic);
          ProfileImageUrl = profilepicres.imageURL || 
                           profilepicres.ProfileImageUrl || 
                           profilepicres.ProfileImageurl || 
                           profilepicres.url || 
                           "";
          console.log("Image uploaded successfully. URL:", ProfileImageUrl);
        } catch (uploadError) {
          console.error("Image upload failed:", uploadError);
        }
      }

      // Debug log
      console.log("Signup Data being sent:", {
        name: fullName,
        email,
        password,
        ProfileImageurl: ProfileImageUrl,
        AdminInviteToken: adminInviteToken // Using state variable correctly
      });

      // API call
      const response = await axiosInstance.post(API_PATH.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        ProfileImageurl: ProfileImageUrl,
        AdminInviteToken: adminInviteToken // Using state variable correctly
      });
      
      console.log("Full API Response:", response.data);
      
      const { role, token } = response.data;
      
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('userRole', role);
        updateuser(response.data);
      }
      
      console.log("User role:", role);
      
      if (role === 'admin') {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/user-dashboard");
      }
      
    } catch (error) {
      console.log("Signup error:", error);
      setError(error.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        <ProfilePhotoSelector image={profilepic} setimage={setprofilepic} />

        {/* Full Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setfullName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-blue-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {/* Admin Invite Token - FIXED */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Admin Invite Token (optional)
          </label>
          <input
            type="text"
            value={adminInviteToken} // FIXED: lowercase 'a'
            onChange={(e) => setadminInviteToken(e.target.value)} // FIXED: lowercase 'a'
            placeholder="Enter invite token if you have one"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={Loading}
          className={`w-full bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300 ${
            Loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'
          }`}
        >
          {Loading ? 'Creating Account...' : 'Sign Up'}
        </button>

        {/* Link to Login */}
        <div className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Log In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export default Signup;