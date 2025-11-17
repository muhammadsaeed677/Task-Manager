import React, { useEffect, useState } from 'react'
import Dashboardlayout from '../../components/layout/Dashboardlayout'
import toast from "react-hot-toast"
import { useLocation, useNavigate } from 'react-router-dom'
import { LuTrash2 } from 'react-icons/lu' // ✅ Added missing import
import { PRIORITY_DATA } from '../../utils/data'
import SelectDropdown from '../../input/SelectDropdown'
import SelectUsers from '../../input/SelectUsers'
//import TodoListTools from '../../input/TodoListinput'
import TodoListinput from '../../input/TodoListinput'
import AddAttachmentsInput from '../../input/AddAttachmentsInput'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATH } from '../../utils/apipath'
import moment from 'moment'
import Modal from '../../components/Modal'
import DeleteAlert from '../../components/layout/DeleteAlert'




const CreateTask = () => {

  const location = useLocation()
  const { taskId } = location.state || {};
  const navigate = useNavigate()

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "low",
    dueDate: null,
    assignedTo: [],
    todos: [],  // ✅ Fixed: Consistent naming
    attachments: []
});

const [currentTask, setCurrentTask] = useState(null);
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);
const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

const handleValueChange = (key, value) => {
    setTaskData((prevData) => ({ ...prevData, [key]: value }));
};

const clearData = () => {
    // reset form
    setTaskData({
        title: "",
        description: "",
        priority: "low",
        dueDate: null,
        assignedTo: [],
        todos: [], // ✅ Fixed: Consistent naming
        attachments: [],
    });
};

// Create Task
// Create Task
// Create Task
const createTask = async () => {
    setLoading(true);

    try {
        const todoList = taskData.todos?.map((item) => ({
            text: item,
            completed: false,
        }));

        // Fix 1: Convert attachments array to strings if needed
        const formattedAttachments = taskData.attachments.map(attachment => 
            typeof attachment === 'string' ? attachment : JSON.stringify(attachment)
        );

        // Fix 2: Check what priority values the server expects
        // Common patterns: 'low', 'LOW', 1, etc.
        const formattedPriority = taskData.priority.toLowerCase(); // or adjust based on server requirements

        const response = await axiosInstance.post(API_PATH.TASKS.CREATE_TASK, {
            title: taskData.title,
            description: taskData.description,
            priority: formattedPriority, // Use formatted priority
            dueDate: new Date(taskData.dueDate).toISOString(),
            assignedTo: taskData.assignedTo,
            todos: todoList,
            attachments: formattedAttachments, // Use formatted attachments
        });

        
        clearData();
        return response.data;
    } catch (error) {
        console.error("Error creating task:", error);
        
        if (error.response) {
            console.error("Server response error:", error.response.data);
            console.error("Status code:", error.response.status);
        }
        
        throw error;
    } finally {
        setLoading(false);
    }
};

// Update Task
// Update Task
const updateTask = async () => {
    setLoading(true);
    
    try {
        // Prepare todo checklist
        const todoList = taskData.todos?.map((item) => {
            const prevTodoChecklist = currentTask?.todos || [];
            const matchedTask = prevTodoChecklist.find((task) => task.text === item);

            return {
                text: item,
                completed: matchedTask ? matchedTask.completed : false,
            };
        }) || [];

        // Prepare attachments
        const formattedAttachments = taskData.attachments.map(attachment => 
            typeof attachment === 'string' ? attachment : JSON.stringify(attachment)
        );

        // Format priority
        const formattedPriority = taskData.priority.toLowerCase();

        const response = await axiosInstance.put(
            API_PATH.TASKS.UPDATE_TASK(taskId),
            {
                title: taskData.title,
                description: taskData.description,
                priority: formattedPriority,
                dueDate: new Date(taskData.dueDate).toISOString(), // Fixed: toISOString()
                assignedTo: taskData.assignedTo,
                todos: todoList, // Fixed: consistent naming
                attachments: formattedAttachments,
            }
        );

        if (response.data) {
            toast.success("Task Updated Successfully");
            // Optional: Redirect to manage tasks page
             navigate('/admin/task');
        }
        
        return response.data;
    } catch (error) {
        console.error("Error updating task:", error); // Fixed: console.error
        
        if (error.response) {
            console.error("Server response error:", error.response.data);
            console.error("Status code:", error.response.status);
        }
        
        throw error;
    } finally {
        setLoading(false);
    }
};

const handleSubmit = async () => {
    // Clear previous errors
    setError("");

    // Validation checks
    if (!taskData.title.trim()) {
        setError("Title is required.");
        return;
    }

    if (!taskData.description.trim()) {
        setError("Description is required.");
        return;
    }

    if (!taskData.dueDate) {
        setError("Due date is required.");
        return;
    }

    if (taskData.assignedTo.length === 0) {
        setError("At least one user must be assigned.");
        return;
    }

    // Set loading state
    setLoading(true);

    try {
        if (taskId) {
            // ✅ Fixed: Added await for async function
            await updateTask();
            toast.success("Task updated successfully!");
        } else {
            // ✅ Fixed: Added await for async function
            await createTask();
            toast.success("Task created successfully!");
        }
        
        
    } catch (error) {
        console.error("Error submitting task:", error);
        setError("Failed to save task. Please try again.");
        toast.error("Something went wrong!");
    } finally {
        setLoading(false);
    }
};

// get Task info by ID
// get Task info by ID
// get Task info by ID
const getTaskDetailsByID = async () => {
    try {
        // Fix 1: Trim any whitespace from taskId
        const cleanTaskId = taskId?.trim();
        
        if (!cleanTaskId) {
            console.error("No task ID provided");
            return;
        }

        console.log("Fetching task with ID:", cleanTaskId);

        const response = await axiosInstance.get(
            API_PATH.TASKS.GET_TASKS_BY_ID(cleanTaskId) // Make sure this function returns correct URL
        );

        if (response.data) {
            const taskInfo = response.data;
            setCurrentTask(taskInfo);

            setTaskData((prevState) => ({
                ...prevState,
                title: taskInfo.title,
                description: taskInfo.description,
                priority: taskInfo.priority,
                dueDate: taskInfo.dueDate
                    ? moment(taskInfo.dueDate).format("YYYY-MM-DD")
                    : null,
                assignedTo: taskInfo?.assignedTo?.map((item) => item?._id) || [],
                todos: taskInfo?.todos?.map((item) => item?.text) || [],
                attachments: taskInfo?.attachments || [],
            }));
        }
    } catch (error) {
        console.error("Error fetching task details:", error);
        toast.error("Failed to load task details");
    }
};

// Also add validation in your useEffect
useEffect(() => {
    if (taskId) {
        // Fix 2: Validate taskId before making the call
        const cleanTaskId = taskId.toString().trim();
        if (cleanTaskId && cleanTaskId.length > 0) {
            console.log("Valid task ID, fetching details...");
            getTaskDetailsByID();
        } else {
            console.error("Invalid task ID:", taskId);
        }
    }
}, [taskId]);

// Delete Task
// Delete Task
const deleteTask = async () => {
    try {
        await axiosInstance.delete(API_PATH.TASKS.DELETE_TASK(taskId));
        setOpenDeleteAlert(false);
        toast.success("Task deleted successfully");
        navigate('/admin/task'); // Redirect after deletion
    } catch (error) {
        console.error(
            "Error deleting task:",
            error.response?.data?.message || error.message
        );
        toast.error("Failed to delete task");
    }
};



  return (
    <Dashboardlayout activeMenu={"Create Task"}> 
      <div className="mt-5">
        <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
          <div className="form-card col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl md:text-xl font-medium">
                {taskId ? "Update Task" : "Create Task"}
              </h2>

              {taskId && (
                <button
                  className="flex items-center gap-1.5 text-[13px] font-medium text-red-600"  
                  onClick={() => setOpenDeleteAlert(true)}
                >
                  <LuTrash2 className="text-base" /> Delete
                </button>
              )}
            </div>

            <div className="mt-4">
              <label className="text-xs font-medium text-slate-600">
                Task Title
              </label>

              <input
                placeholder="Create App UI"
                className="form-input"
                value={taskData.title}
                onChange={({ target }) =>
                  handleValueChange("title", target.value)
                }
              />
            </div>
            <div className="mt-3">
    <label className="text-xs font-medium text-slate-600">
        Description
    </label>
    
    <textarea
        placeholder="Describe task"
        className="form-input"
        rows={4}
        value={taskData.description}
        onChange={({ target }) => 
            handleValueChange("description", target.value)
        }
    />
</div>

<div className="grid grid-cols-12 gap-4 mt-2">
    <div className="col-span-6 md:col-span-4">
        <label className="text-xs font-medium text-slate-600">
            Priority
        </label>
        <SelectDropdown
            options={PRIORITY_DATA}
            value={taskData.priority}
            onChange={(value) => handleValueChange("priority", value)}
            placeholder="Select Priority"
        />
    </div>
    <div className="col-span-6 md:col-span-4">
    <label className="text-xs font-medium text-slate-600">
        Due Date
    </label>
    
    <input
        type="date"
        placeholder="Select due date"
        className="form-input"
        value={taskData.dueDate || ""}
        onChange={({ target }) =>
            handleValueChange("dueDate", target.value)
        }
    />
</div>
<div className="col-span-12 md:col-span-3">
    <label className="text-xs font-medium text-slate-600">
        Assign To
    </label>
    <SelectUsers
        selectedUsers={taskData.assignedTo}
        setSelectedUsers={(value) => {
            handleValueChange("assignedTo", value);
        }}
    />
</div>

    </div> 
    <div className="mt-3">
    <label className="text-xs font-medium text-slate-600">
        TODO Checklist
    </label>

    <TodoListinput
        todoList={taskData?.todos}
        setTodoList={(value) =>
            handleValueChange("todos", value)
        }
    />
</div>

<div className="mt-3">
    <label className="text-xs font-medium text-slate-600">
        Add Attachments
    </label>
    <AddAttachmentsInput
        attachments={taskData.attachments}
        setAttachments={(value) =>
            handleValueChange("attachments", value)
        }
    />
</div>

{error && (
    <p className="text-xs font-medium text-red-500 mt-5">{error}</p>
)}

<div className="flex justify-end mt-7">
    <button
        className="add-btn"
        onClick={handleSubmit}
        disabled={loading}
    >
        {taskId ? "UPDATE TASK" : "CREATE TASK"}
    </button>
</div>

          </div>
        </div>
      </div>
      <Modal
    isOpen={openDeleteAlert}
    onClose={() => setOpenDeleteAlert(false)}
    title="Delete Task">
    <DeleteAlert
    content="Are you sure you want to delete this task?"
    onDelete={() => deleteTask()}
/>
</Modal>
    </Dashboardlayout>
  )
}

export default CreateTask