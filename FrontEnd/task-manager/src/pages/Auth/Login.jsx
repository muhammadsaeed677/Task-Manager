import React, { useContext, useState } from "react";
import AuthLayout from "../../components/layout/Authlayout";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helpper";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATH } from "../../utils/apipath";
import { UserContext } from "../../context/UserContext";
//import{UserContext} from "../../context/UserContext"


//const {updateuser}=useContext(UserContext())
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false); // Added loading state

  const navigate = useNavigate();
  const {updateuser}=useContext(UserContext)

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Login data:", { email, password });

    // ✅ Validate email
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // ✅ Validate password
    if (!password) {
      setError("Password cannot be empty.");
      return;
    }

    // ✅ Clear error if all inputs are valid
    setError("");
    setLoading(true);
    try {
      // Add your API call logic here
      const response = await axiosInstance.post(API_PATH.AUTH.LOGIN, {
        email,
        password
      });
      
      const { role, token } = response.data;
      
      if (token) {
        localStorage.setItem('token', token);
        localStorage.setItem('userRole', role);

        updateuser(response.data)
        
      }
      console.log(role)
      
      if (role === 'admin') {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/user-dashboard");
      }
      
    } catch (error) {
      console.log("Login error:", error);
      setError(error.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false); // Uncommented this line
    }
       
    
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email Field */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        {/* Password Field with Show/Hide Button */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none pr-10"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />

            {/* Toggle Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-blue-600"
              disabled={loading}
            >
              {showPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.98 8.223A10.477 10.477 0 0112 5.25c4.146 0 7.962 2.39 10.02 5.973a10.477 10.477 0 01-2.013 2.59M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3l18 18"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-.855 2.683-2.79 4.926-5.25 6.338M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* ✅ Error Message */}
        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300 ${
            loading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-700"
          }`}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>

        {/* Links */}
        <div className="flex justify-between text-sm text-gray-600 mt-4">
          <a href="#" className="hover:text-blue-600">
            Forgot Password?
          </a>
          <Link to="/SignUp" className="hover:text-blue-600">
            Don't have an account? Sign Up
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export default Login;

