import React, { useContext } from 'react'

import{
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
}from 'react-router-dom';
import SingUp from './pages/Auth/SingUp';
import Dashboard from './pages/Admin/Dashboard';
import Login from './pages/Auth/Login';

import PrivateRoutes from './routes/PrivateRoutes';
import ManageTasks from './pages/Admin/ManageTasks';
import CreateTask from './pages/Admin/CreateTask';
import MangeUsers from './pages/Admin/MangeUsers';
import UserDashboard from './pages/user/UserDashboard';
import MyTasks from './pages/user/MyTasks';
import ViewTaskDetails from './pages/user/ViewTaskDetails';
import UserProvider, { UserContext } from './context/UserContext';
//import UserProvider from './context/userContext';
//import UserProvider from './context/UserContext';
import { Outlet } from "react-router-dom";
import Logout from './pages/Auth/Logout';
import { Toaster } from 'react-hot-toast';




function App() {
  return (
    
    <UserProvider>
    <div >
      <Router>
        <Routes>
          
          <Route path='/signup' element={<SingUp/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/logout' element={<Logout/>}/>

          {/* Admin Routes */}
          <Route element={<PrivateRoutes allowedRoles={['Admin']}/>}>
          <Route path='/admin/dashboard' element={<Dashboard/>}/>
          <Route path='/admin/task' element={<ManageTasks/>}/>
          <Route path='/admin/create-task' element={<CreateTask/>}/>
          <Route path='/admin/manage-user' element={<MangeUsers/>}/>
          </Route>

          {/* User Routes */}
          <Route element={<PrivateRoutes allowedRoles={['Admin']}/>}>
          <Route path='/user/user-dashboard' element={<UserDashboard/>}/>
          <Route path='/user/my-task' element={<MyTasks/>}/>  
          <Route path='/user/task-details/:id' element={<ViewTaskDetails/>}/>
          </Route>
          <Route path='/' element={<Root/>}/>
        </Routes>
      </Router>

      <Toaster 
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: '#363636',
                        color: '#fff',
                    },
                }}
            />
    </div>
    </UserProvider>
    
   
  )
}

export default App


const Root = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <Outlet />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return user.role === "admin" ? (
    <Navigate to="/admin/dashboard" replace />
  ) : (
    <Navigate to="/user/user-dashboard" replace />
  );
};


