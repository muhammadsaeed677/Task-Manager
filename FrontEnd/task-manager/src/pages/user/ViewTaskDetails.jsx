

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATH } from '../../utils/apipath';
import Dashboardlayout from '../../components/layout/Dashboardlayout';
import moment from 'moment';
import AvatarsGroup from '../../components/layout/AvatarsGroup';
import { LuExternalLink } from 'react-icons/lu';

const ViewTaskDetails = () => {
    const { id } = useParams();
    const [task, setTask] = useState(null);

    const getStatusTagColor = (status) => {
        switch (status) {
            case "In Progress":
                return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";
            case "Completed":
                return "text-line-500 bg-line-50 border border-line-500/20";
            default:
                return "text-violet-500 bg-violet-50 border border-violet-500/10";
        }
    };

    // Get Task info by ID
    // Get Task info by ID
const getTaskDetailsByID = async () => {
    try {
        const response = await axiosInstance.get(
            API_PATH.TASKS.GET_TASKS_BY_ID(id)
        );
        if (response.data) {
            const taskInfo = response.data;
            setTask(taskInfo);
        }
    } catch (error) {
        console.error("Error fetching task details:", error);
    }
};

    // Handle todo check
    // Handle todo check
// Handle todo check
const updateTodoCheckList = async (index) => {
    const todoChecklist = [...(task?.todos || [])];
    const taskId = id;

    if (todoChecklist && todoChecklist[index]) {
        // Toggle the completed status
        const originalState = todoChecklist[index].completed;
        todoChecklist[index].completed = !originalState;
        
        try {
            const response = await axiosInstance.patch(
                `/api/tasks/updatetaskchecklist/${taskId}`, // Direct URL without API_PATH
                { todos: todoChecklist } // Changed to 'todos' to match your data structure
            );
            
            if (response.status === 200) {
                setTask(response.data?.task || task);
            } else {
                // Revert the toggle if the API call fails
                todoChecklist[index].completed = originalState;
            }
        } catch (error) {
            console.error("Error updating todo checklist:", error);
            // Revert the toggle if there's an error
            todoChecklist[index].completed = originalState;
        }
    }
};

    // Handle attachment Link click
    const handleLinkClick = (link) => {
      if (!/^https?:\/\//i.test(link)) {
        link = "https://" + link;
    }
        window.open(link, "_blank");
    };

    useEffect(() => {
        if (id) {
            getTaskDetailsByID();
        }
    }, [id]);

    return (
        <Dashboardlayout activeMenu={'My Tasks'}>
          <div className="mt-5">
        {task ? (
            <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
                <div className="form-card col-span-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl md:text-xl font-medium">
                            {task?.title}
                        </h2>
                        <div
                            className={`text-[13px] font-medium ${getStatusTagColor(
                                task?.status
                            )} px-4 py-0.5 rounded`}
                        >
                            {task?.status}
                        </div>
                    </div>
                    <div className="mt-4">
    <InfoBox label="Description" value={task?.description} />
</div>
<div className="grid grid-cols-12 gap-4 mt-4">
    <div className="col-span-6 md:col-span-4">
        <InfoBox label="Priority" value={task?.priority} />
    </div>
    <div className="col-span-6 md:col-span-4">
        <InfoBox
            label="Due Date"
            value={ 
                task?.dueDate
                    ? moment(task?.dueDate).format("Do MMM YYYY")
                    : "N/A"
            }
        />
    </div>
    <div className="col-span-6 md:col-span-4">
        <label className="text-xs font-medium text-state-500">
            Assigned To
        </label>
        <AvatarsGroup
            avatars={ 
                task?.assignedTo?.map((item) => item?.profileImageUrl) || 
                []
            }
            maxVisible={5}
        />
    </div>
</div>
<div className="mt-2">
    <label className="text-xs font-medium text-state-500">
        Todo Checklist
    </label>

    {task?.todos?.map((item, index) => (
        <TodoCheckList
            key={`todo_${index}`}
            text={item.text}
            isChecked={item?.completed}
            onChange={() => updateTodoCheckList(index)}
        />
    ))}
</div>

<div className="mt-2">
    <label className="text-xs font-medium text-state-500">
        Attachments
    </label>

    {task?.attachments?.map((link, index) => (
        <Attachment
            key={`link_${index}`}
            link={link}
            index={index}
            onClick={() => handleLinkClick(link)}
        />
    ))}
</div>

                </div>
            </div>
        ) : (
            <div>Loading task details...</div>
        )}
    </div>
        </Dashboardlayout>
        
    );
};

export default ViewTaskDetails;
const InfoBox = ({ label, value }) => {
    return (
        <div>
            <label className="text-xs font-medium text-state-500">
                {label}
            </label>
            <p className="text-[15px] md:text-[13px] font-medium text-gray-700 mt-0.5">
                {value}
            </p>
        </div>
    );
};

const TodoCheckList = ({ text, isChecked, onChange }) => {
    return (
        <div className="flex items-center gap-3 p-3">
            <input
                type="checkbox"
                checked={isChecked}
                onChange={onChange}
                className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded-sm"
            />
            <p className="text-[13px] text-gray-800">{text}</p>
        </div>
    );
};

const Attachment = ({ link, index, onClick }) => {
    return (
        <div 
            className="flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 cursor-pointer"
            onClick={onClick}
        >
            <div className="flex-1 flex items-center gap-3">
                <span className="text-xs text-gray-400 font-semibold mr-2">
                    {index < 9 ? `0${index + 1}` : index + 1}
                </span>
                <p className="text-xs text-black truncate">{link}</p>
            </div>
            <div className="flex">
                <LuExternalLink className="w-4 h-4 text-gray-400" />
            </div>
        </div>
    );
};