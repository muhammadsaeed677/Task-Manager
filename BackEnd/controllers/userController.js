const  User= require('../models/user');
const Task = require('../models/task');
const bcrypt = require('bcryptjs');

// Get Users
//private route
//admin only

const getUsers = async (req, res) => {
    try {
        //get all users with role 'member', exclude password field
        const users=await User.find({role:'member'}).select('-password');

        const userwithTaskCounts = await Promise.all(users.map( async (user) => {
            const pendingTasksCount = await Task.countDocuments({ assignedTo: user._id, status: 'pending' });
            const completedTasksCount = await Task.countDocuments({ assignedTo: user._id, status: 'completed' });
            const inProgressTasksCount = await Task.countDocuments({ assignedTo: user._id, status: 'in-progress' });
            return {
                ...user._doc,
                pendingTasksCount,
                completedTasksCount,
                inProgressTasksCount
            };
        }));
        res.status(200).json(userwithTaskCounts);


        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}


//get user by id
//private route
const getUserById = async (req, res) => {
    try {
        const user=await User.findById(req.params.id).select('-password');
        if(!user){
            return  res.status(404).json({message:'User not found'});
        }
        res.status(200).json(user);
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

//delete user
//private route
//admin only
const deleteUser = async (req, res) => {}

module.exports = {
    getUsers,
    getUserById,
    deleteUser
};
