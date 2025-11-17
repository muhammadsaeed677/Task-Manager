import React, { useEffect, useState } from 'react'
import Dashboardlayout from '../../components/layout/Dashboardlayout'
import axiosInstance from '../../utils/axiosinstance';
import { API_PATH } from '../../utils/apipath';
import { LuFileSpreadsheet } from 'react-icons/lu';
import UserCard from '../../components/cards/UserCard';

function ManageUsers() {
  const [allUsers, setAllUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const getAllUsers = async () => {
    setLoadingUsers(true);
    try {
      const response = await axiosInstance.get(API_PATH.USERS.GET_ALL_USERS);
      if (response.data?.length > 0) {
        setAllUsers(response.data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    getAllUsers();
    return () => {}
  }, []);

  const handleDownloadReport = async () => {
    try {
        const response = await axiosInstance.get(API_PATH.REPORTS.EXPORT_USERS, {
            responseType: "blob",
        });

        // Create a URL for the blob
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "user_details.xlsx");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error downloading user details:", error);
        toast.error("Failed to download user details. Please try again.");
    }
};

  return (
    <Dashboardlayout activeMenu="Team Member">
      <div className="mt-5 mb-10">
        <div className="flex md:flex-row md:items-center justify-between">
          <h2 className="text-xl md:text-xl font-medium">Team Members</h2>
          <button className="flex md:flex download-btn" onClick={handleDownloadReport}>
            <LuFileSpreadsheet className="text-lg" />
            Download Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {allUsers?.map((user) => (
            <div key={user._id}>
              <UserCard userInfo={user}/>
              
            </div>
          ))}
        </div>
      </div>
    </Dashboardlayout>
  )
}



export default ManageUsers;