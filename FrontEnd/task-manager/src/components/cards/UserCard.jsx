import React from 'react'

const UserCard = ({userInfo}) => {
    console.log("User Info:", userInfo);
    return (
        <div className="user-card p-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img 
                        src={userInfo?.profileImageUrl} 
                        alt={`Avatar`} 
                        className="w-12 h-12 rounded-full border-2 border-white" 
                    />
                    <div>
                        <p className="text-sm font-medium">{userInfo?.name}</p>
                        <p className="text-xs text-gray-500">{userInfo?.email}</p>
                    </div>
                </div>
            </div>
            <div className="flex items-end gap-3 mt-3">
                <StatCard
                  label="Pending"
                  count={userInfo?.pendingTasksCount || 0}
                  status="pending"
                />
                <StatCard
                  label="In Progress"
                  count={userInfo?.inProgressTasksCount || 0}
                  status="in-progress"
                />
                <StatCard
                  label="Completed"
                  count={userInfo?.completedTasksCount || 0}
                  status="completed"
                />

              
            </div>
        </div>
    )
}
export const StatCard = ({ label, count, status }) => {
  const getStatusTagColor = () => {
    switch (status) {
      case "pending":
        return "text-yellow-500 bg-yellow-50 border border-yellow-500/10";
      case "in-progress":
        return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";
      case "completed":
        return "text-green-500 bg-green-50 border border-green-500/10"; 
      default:
        return "text-gray-500 bg-gray-50 border border-gray-500/10";
    }
  };

  return (
    <div className="bg-white rounded-md py-2 shadow-xs border border-gray-200">
      <div className="px-2">
        <p className="text-[10px] text-gray-500">{label}</p>
        <h3 className="text-base font-semibold text-gray-800">{count}</h3>
        <div className={`text-[9px] font-medium ${getStatusTagColor()} px-1.5 py-0.5 rounded-full inline-block mt-1`}>
          {status}
        </div>
      </div>
    </div>
  );
}
export default UserCard