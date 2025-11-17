
import React, { useContext, useEffect, useState } from "react";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/UserContext";
import Dashboardlayout from "../../components/layout/Dashboardlayout";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATH } from "../../utils/apipath";
import moment from "moment";
import { addThousandsSeparator } from "../../utils/helpper";
import InfoCard from "../../components/cards/InfoCard";
import { IoMdCard } from "react-icons/io";
import { LuArrowRight } from "react-icons/lu";
import TaskListTable from "../../components/layout/TaskListTable";
import CustomPieChart from "../../components/charts/CustomPieChart";
import Custombarchart from "../../components/charts/Custombarchart";
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];
function UserDashboard() {
  useUserAuth();
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [barChartData, setBarChartData] = useState(null);
  const [pieChartData, setPieChartData] = useState(null);


  // Prepare Chart Data
const prepareChartData = (data) => {
    console.log('=== prepareChartData START ===');
    console.log('Full data:', data);
    
    // CORRECTED: Access properties at root level
    const taskDistribution = data?.taskDistribution;
    const priorityDistribution = data?.priorityDistribution;

    console.log('Task distribution:', taskDistribution); // Should show {pending: 1, in_progress: 1, completed: 0, all: 2}
    console.log('Priority distribution:', priorityDistribution); // Should show {low: 0, medium: 0, high: 2}

    // Pie Chart Data (Task Status Distribution)
    const taskDistributionData = [
        { status: "Pending", count: taskDistribution?.pending || 0 },
        { status: "In Progress", count: taskDistribution?.in_progress || 0 },
        { status: "Completed", count: taskDistribution?.completed || 0 },
    ];

    console.log('Final pie chart data:', taskDistributionData);
    console.log('=== prepareChartData END ===');

    setPieChartData(taskDistributionData);

    // Bar Chart Data (Priority Distribution)
    const priorityLevelData = [
        { priority: "low", count: priorityDistribution?.low || 0 },
        { priority: "medium", count: priorityDistribution?.medium || 0 },
        { priority: "high", count: priorityDistribution?.high || 0 },
    ];

    console.log('Final bar chart data:', priorityLevelData);

    setBarChartData(priorityLevelData);
};

  // ✅ Fetch Dashboard Data
  const getDashboardData = async () => {
    try {
      const response = await axiosInstance.get(API_PATH.TASKS.GET_DISHBOARD_DATA);

      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data?.chart || null)

        // Use response.data directly instead of stale state
       // console.log("🔍 Checking values:");
       // console.log("Total:", response.data?.statistics?.totalTasks);
       // console.log("Completed:", response.data?.statistics?.completedTasks);
       // console.log("In Progress:", response.data?.statistics?.inprogressTasks);
       // console.log("Pending:", response.data?.statistics?.pendingTasks);
       console.log('=== FULL API RESPONSE ===');
      console.log('Response data:', response.data);
      console.log('Response keys:', Object.keys(response.data));
      console.log('========================');
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const onSeeMore = () => {
   
    navigate('/admin/task');
  } 

  // ✅ Run only once on mount
  useEffect(() => {
    getDashboardData();
  }, []); // Fixed dependency array — stays constant

  return (
    <Dashboardlayout activeMenu="Dashboard">
      <div className="card my-5 bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="col-span-3">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
              Good Morning, {user?.name || "Guest"} ☀️
            </h2>
            <p className="text-xs md:text-[13px] text-gray-500 mt-1.5">
              {moment().format("dddd, Do MMM YYYY")}
            </p>
          </div>
        </div>

        {/* Info Cards Section */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mt-5">
          <InfoCard
            icon={<IoMdCard />}
            label="Total Tasks"
            value={addThousandsSeparator(dashboardData?.statistics?.totalTasks || 0)}
            color="bg-blue-500"
          />
          <InfoCard
            icon={<IoMdCard />}
            label="Pending Tasks"
            value={addThousandsSeparator(dashboardData?.statistics?.pendingTasks || 0)}
            color="bg-yellow-500"
          />
          <InfoCard
    icon={<IoMdCard className="text-2xl" />}
    label="Completed Tasks"
    value={addThousandsSeparator(dashboardData?.statistics?.completedTasks || 0)}
    color="bg-green-500"
  />
  <InfoCard
    icon={<IoMdCard className="text-2xl" />}
    label="In Progress"
    value={addThousandsSeparator(dashboardData?.statistics?.inprogressTasks || 0)}
    color="bg-blue-500"
  />
  <InfoCard
    icon={<IoMdCard className="text-2xl" />}
    label="Overdue Tasks"
    value={addThousandsSeparator(dashboardData?.statistics?.overdueTasks || 0)}
    color="bg-red-500"
  />
        </div>
      </div>

      {/* Recent Tasks Section */}
{/* Recent Tasks Section */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4 md:my-6">

  <div className="card">
    <div className="flex items-center justify-between">
        <h5 className="font-medium">Task Distribution</h5>
    </div>
    
    <CustomPieChart
        data={pieChartData}
        
        colors={COLORS}
    />
</div>
<div className="card">
    <div className="flex items-center justify-between">
        <h5 className="font-medium">Task Distribution</h5>
    </div>
    {console.log('barChartData:', barChartData)}
    {console.log('barChartData length:', barChartData?.length)}
    {console.log('barChartData type:', typeof barChartData)}
    <Custombarchart
    data={barChartData}/>
    
    
</div>
  <div className="md:col-span-2">
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h5 className="text-lg font-semibold text-gray-800">Recent Tasks</h5>
        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>
      
      {/* TaskListTable inside card */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <TaskListTable tableData={dashboardData?.recentTasks || []} />
      </div>
    </div>
  </div>
</div>
    </Dashboardlayout>
  );
}

export default UserDashboard;
