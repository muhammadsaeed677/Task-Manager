import { useContext, useEffect } from "react"
import { UserContext } from "../context/UserContext"
import { Navigate, useNavigate } from "react-router-dom"

export const useUserAuth=()=>{
    const { user, loading, clearuser } =useContext(UserContext)
    const navigate = useNavigate

    useEffect(()=>{
        if (loading) {
            return;
            
        }
        if(!user){
            clearuser()
            //navigate('/login')
            
        }
    },[user, loading, clearuser,navigate]);
    

}