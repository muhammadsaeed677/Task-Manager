// frontend > Task-Manager > src > utils > data.js

import {
    LuLayoutDashboard,
    LuUsers,
    LuClipboardCheck,
    LuSquarePlus,
    LuLogOut,
} from "react-icons/lu";

export const SIDEBAR_MENU_DATA = [
    {
        id: "01",
        label: "Dashboard",
        icon: LuLayoutDashboard,
        path: "/admin/dashboard",
    },
    {
        id: "02",
        label: "Manage Tasks",
        icon: LuClipboardCheck,
        path: "/admin/task",
    },
    {
        id: "03",
        label: "Create Task",
        icon: LuSquarePlus,
        path: "/admin/create-task",
    },
    {
        id: "04",
        label: "Team Member",
        icon: LuUsers,
        path: "/admin/manage-user",
    },
    {
        id: "05",
        label: "Logout",
        icon: LuLogOut,
        path: "/logout",
    },
];


export const SIDE_MENU_USER_DATA = [
    {
        id: "01",
        label: "Dashboard",
        icon: LuLayoutDashboard,
        path: "/user/user-dashboard",
    },
    {
        id: "02",
        label: "My Tasks",
        icon: LuClipboardCheck,
        path: "/user/my-task",
    },
    {
        id: "05",
        label: "Logout",
        icon: LuLogOut,
        path: "/logout",
    },
];
export const PRIORITY_DATA = [
    {
        label: "Low",
        value: "low",
        color: "bg-gray-400",
        level: 1
    },
    {
        label: "Medium", 
        value: "medium",
        color: "bg-yellow-500",
        level: 2
    },
    {
        label: "High",
        value: "high",
        color: "bg-red-500",
        level: 3
    }
];

export const STATUS_DATA = [
    {
        label: "Pending",
        value: "pending",
        color: "bg-yellow-500"
    },
    {
        label: "In Progress",
        value: "in-progress",
        color: "bg-blue-500"
    },
    {
        label: "Completed",
        value: "completed",
        color: "bg-green-500"
    }
];