import React from 'react'
import moment from 'moment';

const TaskListTable = ({tableData}) => {
    const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border border-green-200';
      case 'pending': return 'bg-purple-100 text-purple-800 border border-purple-200';
      case 'in-Progress': return 'bg-cyan-100 text-cyan-800 border border-cyan-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };
  const getPriorityBadgeColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border border-orange-200';
      case 'low': return 'bg-green-100 text-green-800 border border-green-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };
  return (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b border-gray-200">
          <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
          <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
          <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Priority</th>
          <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created On</th>
        </tr>
      </thead>
      <tbody>
        {tableData.map((task) => (
          <tr key={task._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="py-3 px-4 text-sm text-gray-900">{task.title}</td>
            <td className="py-3 px-4">
              <span className={`px-2 py-1 text-xs rounded inline-block ${getStatusBadgeColor(task.status)}`}>
                {task.status}
              </span>
            </td>
            <td className="py-3 px-4">
              <span className={`px-2 py-1 text-xs rounded inline-block ${getPriorityBadgeColor(task.priority)}`}>
                {task.priority}
              </span>
            </td>
            <td className="py-3 px-4 text-sm text-gray-600">
              {task.createdAt ? moment(task.createdAt).format('DD MMM YYYY') : 'N/A'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}

export default TaskListTable