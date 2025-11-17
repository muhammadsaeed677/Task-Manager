import React, { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
//import { UserContext } from "../context/UserContext"; // adjust path if needed

const Logout = () => {
  const { clearuser } = useContext(UserContext);

  useEffect(() => {
    // Clear user data from context and local storage
    setUser(null);
    localStorage.removeItem("user"); // if you're storing user in localStorage
  }, [clearuser]);

  // Redirect to login page
  return <Navigate to="/login" replace />;
};

export default Logout;
