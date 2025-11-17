export const BASE_URL="http://localhost:3000"

export const API_PATH={
    AUTH:{
        REGISTER:"/api/auth/registerUser",
        LOGIN:"/api/auth/loginUser",
        GET_PROFILE:"/api/auth/getUserProfile"

    },
    USERS:{
        GET_ALL_USERS:"/api/users/getallusers",
        GET_USER_BY_ID:(UserId)=>`api/users/${UserId}`,
        CREATE_USER :"",
        UPDATE_USER:"",
        DELETE_USER:""
    },
    TASKS:{
        GET_DISHBOARD_DATA:"/api/tasks/dishboard",
        GET_USER_DISHBOARD_DATA:"/api/tasks/user/dishboard",
        GET_ALL_TASKS:"/api/tasks",
        GET_TASKS_BY_ID:(TaskId)=>`/api/tasks/${TaskId}`,
        CREATE_TASK:"/api/tasks/createtask",
        UPDATE_TASK:(TaskId)=>`/api/tasks/updatetask/${TaskId}`,
        DELETE_TASK:(TaskId)=>`/api/tasks/deletetask/${TaskId}`,
        UPDATE_TASK_STATUS:(TaskId)=>`/api/tasks/updatetaskstatus/${TaskId}`,
        UPDATE_TODO_CHECKLIST:(TaskId)=>`/api/tasks/updatetaskchecklist/${TaskId}`
    },
    REPORTS:{
        EXPORT_TASK:"/api/reports/task",
        EXPORT_USERS:"/api/reports/user",


    },
    IMAGES:{
        UPLOAD_IMAGE:"/api/auth/uploadPic"
    }
}