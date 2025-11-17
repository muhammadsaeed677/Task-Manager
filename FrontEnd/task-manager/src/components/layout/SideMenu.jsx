import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../../context/UserContext'
import { useNavigate } from 'react-router-dom'
import { SIDE_MENU_USER_DATA, SIDEBAR_MENU_DATA } from '../../utils/data'

const SideMenu=({activeMenu})=> {
  const{user,clearuser}=useContext(UserContext)
  const[sidemenudata,setsidemenudata]=useState([])
  const navigate=useNavigate();
  
  
  const handleclick=(route)=>{

    if (route==='logout') {
      handlelogout
      
      return
      
    }
    else{
      navigate(route)
    }

  }

  const handlelogout=()=>{
    localStorage.clear()
    clearuser()
    navigate('/login')
  }

  useEffect(()=>{
    

    if (user) {
      
    
      
      setsidemenudata(user?.role === 'admin' ? SIDEBAR_MENU_DATA:SIDE_MENU_USER_DATA)
      
    }
    return ()=>{};

  },[user])
  return (
  <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200/50 sticky top-0">
    <div className="flex flex-col items-center justify-center mb-7 pt-5">
      <div className="relative">
        {user?.ProfileImageurl ? (
          <img 
            src={user.ProfileImageurl} 
            alt="Profile Image" 
            className="w-20 h-20 rounded-full object-cover" 
          />
        ) : (
          <div className="w-20 h-20 bg-slate-400 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-lg">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
        )}
      </div>

      {user?.role === "admin" && (
        <div className="text-[10px] font-medium text-white bg-primary px-3 py-0.5 rounded mt-1">
          Admin
        </div>
      )}
      <h5 className="text-gray-950 font-medium leading-6 mt-3">
        {user?.name || "User"}
      </h5>
      <p className="text-gray-500 text-sm">{user?.email || "No email"}</p>
    </div>

    {sidemenudata.map((item, index) => (
      <button 
        key={`menu-${index}`}
        className={`w-full flex items-center gap-4 text-[15px] px-6 py-3 ${
          activeMenu === item.label
            ? "text-primary bg-gradient-to-r from-blue-50/40 to-blue-100/50 border-r-3 border-primary"
            : "text-gray-600 hover:bg-gray-50"
        }`}
        onClick={() => handleclick(item.path)}
      >
        <item.icon className="text-xl" />
        <span>{item.label}</span>
      </button>
    ))}
  </div>
);
}

export default SideMenu