import axios from 'axios'
import { BASE_URL } from './apipath'

const axiosInstance=axios.create({
    baseURL:BASE_URL,
    timeout:10000,
    headers: {
    "Content-Type": "application/json",
  },
})

axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem("token");

    // If token exists, attach it to headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);
axiosInstance.interceptors.response.use((response)=>{
    return response
},(error)=>{
    if (error.response) {
        if (error.response.status===401) {
            window.location.href='/login'
            
        }
        else if(error.response.status===500){
            console.log("server error try again")
        }
        else {
            console.log("request time out")
        }
        return Promise.reject(error);
        
    }
})
export default axiosInstance;