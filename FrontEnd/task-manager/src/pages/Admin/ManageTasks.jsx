import React, { useEffect, useState } from 'react'
import Dashboardlayout from '../../components/layout/Dashboardlayout'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATH } from '../../utils/apipath';
import { LuFileSpreadsheet } from 'react-icons/lu';
import TaskStatusTabs from '../../components/layout/TaskStatusTabs';
import TaskCard from '../../components/cards/TaskCard';

function ManageTasks() {
  const [allTasks, setAllTasks] = useState([]);
    const [tabs, setTabs] = useState([]);
    const [filterStatus, setFilterStatus] = useState("All");
    const navigate = useNavigate();


    const getAllTasks = async () => {
    try {
        // Convert filter status to match API expected values
        let apiStatus = "";
        if (filterStatus === "Pending") apiStatus = "pending";
        else if (filterStatus === "In Progress") apiStatus = "in-progress";
        else if (filterStatus === "Completed") apiStatus = "completed";

        const response = await axiosInstance.get(API_PATH.TASKS.GET_ALL_TASKS, {
            params: {
                status: filterStatus === "All" ? "" : apiStatus,
            },
        });

        setAllTasks(response.data?.tasks?.length > 0 ? response.data.tasks : []);

        // Map statusSummary data with fixed labels and order
        const statusSummary = response.data?.statusSummary || {};

        const statusArray = [
            { label: "All", count: statusSummary.all || 0 },
            { label: "Pending", count: statusSummary.pendingTasks || 0 },
            { label: "In Progress", count: statusSummary.inprogressTask || 0 },
            { label: "Completed", count: statusSummary.completedTasks || 0 },
        ];

        setTabs(statusArray);
    } catch (error) {
        console.error("Error fetching tasks:", error);
    }
};

    const handleClick = (taskData) => {
        navigate('/admin/create-task', { state: { taskId: taskData._id } });
    };
    const handleDownloadReport = async () => {
    try {
        const response = await axiosInstance.get(API_PATH.REPORTS.EXPORT_TASK, {
            responseType: "blob",
        });

        // Create a URL for the blob
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "task_details.xlsx");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Error downloading task details:", error);
        toast.error("Failed to download task details. Please try again.");
    }
};

    useEffect(() => {
        getAllTasks(filterStatus);
    }, [filterStatus]);
  return (
    <Dashboardlayout activeMenu="Manage Tasks">
        <div className="my-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex items-center justify-between mb-4 md:mb-0">
                    <h2 className="text-xl md:text-2xl font-medium">Manage Tasks</h2>
                    
                </div>

                
                {/* Add this button for larger screens */}

                {tabs?.[0]?.count > 0 && (
  <div className="flex items-center gap-3">
    <TaskStatusTabs
      tabs={tabs}
      activeTab={filterStatus}
      setActiveTab={setFilterStatus}
    />

    <button className="hidden md:flex download-btn" onClick={handleDownloadReport}>
      <LuFileSpreadsheet className="text-lg" />
      Download Report
    </button>
  </div>
)}
                
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
    {allTasks?.map((item, index) => (
        <TaskCard
            key={item._id}
            title={item.title}
            description={item.description}
            priority={item.priority}
            status={item.status}
            progress={item.progress}
            createdAt={item.createdAt}
            dueDate={item.dueDate}
            assignedTo={item.assignedTo?.map((item) => item.ProfileImageurl) || []}
            attachmentCount={item.attachment?.length || 0}
            completedTodoCount={item.completedTodoCount || 0}
            todoCheckList={item.todos || []}
            onClick={() => {
                handleClick(item);
            }}
        />
    ))}
</div>
        </div>
    </Dashboardlayout>
);
}

export default ManageTasks