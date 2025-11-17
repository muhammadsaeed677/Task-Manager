import React from "react";
import { createContext,useEffect,useState } from "react";
import axiosInstance from "../utils/axiosinstance";
import { API_PATH } from "../utils/apipath";




export const UserContext=createContext();
const UserProvider=({children})=>{
    const[user,setuser]=useState(null)
    const[loading,setloading]=useState(true)

    useEffect(()=>{
        if (user) {
            return;
            }
            const token=localStorage.getItem('token');
            if (!token) {
                setloading(false)
                return;
                
            }
            const fetchuser=async()=>{
                try {
                    const response=await axiosInstance.get(API_PATH.AUTH.GET_PROFILE);
                    setuser(response.data)
                    
                } catch (error) {
                    console.log("user not auntheticated",error)
                    clearuser()
                    
                }
                finally{
                    setloading(false)
                }
            }
            fetchuser();
    },[])

    const updateuser=(userdata)=>{
        setuser(userdata)
        localStorage.getItem('token',userdata.token)
        setloading(false)
    }
    const clearuser=()=>{
        setuser(null)
        localStorage.removeItem('token');
    }
    return(
        <UserContext.Provider  value={{user ,loading, updateuser, clearuser}}>
            {children}
        </UserContext.Provider>
    )
    
}
export default UserProvider;