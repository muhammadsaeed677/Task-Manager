const Task = require('../models/task');

//get task (admin can see all tasks, member can see only their tasks)

const getTasks = async (req, res) => {

    try {
        const{status}=req.query;
        let filter={};

        if (status) {
            filter.status=status;
            
        }
        let tasks;
        

        if (req.user.role==='admin') {
            //admin can see all tasks
             tasks=await Task.find(filter).populate('assignedTo', "name email ProfileImageurl ");
            
        }
        else {
            //member can see only their tasks
            tasks=await Task.find({ ...filter, assignedTo: req.user._id }).populate('assignedTo', "name email ProfileImageurl ");
        }

        //add todo complete checklist 
        tasks= await Promise.all(tasks.map( async (task) => {
            const completedCounts=task.todos.filter(item=>item.completed).length;
            return {
                ...task._doc,   
                todoCompletedCount: completedCounts}
        }));

        //status summary counts

        const allTasks=await Task.countDocuments(req.user.role==='admin' ? {} : { assignedTo: req.user._id });
        const pendingTasks=await Task.countDocuments({ ...filter , status:'pending',...(req.user.role!='admin'&&{assignedTo:req.user._id}) });
        const inprogressTask=await Task.countDocuments({ ...filter , status:'in-progress',...(req.user.role!=='admin'&&{assignedTo:req.user._id}) });
        const completedTasks=await Task.countDocuments({ ...filter , status:'completed',...(req.user.role!=='admin'&&{assignedTo:req.user._id}) });

        return res.status(200).json({
            tasks,
            statusSummary:{
                all:allTasks,
                pendingTasks,
                inprogressTask,
                completedTasks
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

//get task by id

const getTaskById = async (req, res) => {
    try {
        const task=await Task.findById(req.params.id).populate('assignedTo', "name email ProfileImageurl ");
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }
        res.status(200).json(task);
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

//create task only by admin

const createTask = async (req, res) => {

    try {
        const { title, description, priority, status, dueDate, assignedTo,createdby, attachments,todos } = req.body;

        if (!Array.isArray(assignedTo)) {
            return res.status(400).json({ message: 'assignedTo must be an array of user IDs' });
            
        }

        const task= await Task.create({
            title,
            description,
            priority,
            status,
            dueDate,
            assignedTo,
            createdby:req.user._id,
            attachments,
            todos
        });

        res.status(201).json(task);


        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const updateTask = async (req, res) => {
    try {
        const task=await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }
        task.title=req.body.title||task.title;
        task.description=req.body.description||task.description;
        task.priority=req.body.priority||task.priority;
        task.status=req.body.status||task.status;
        task.dueDate=req.body.dueDate||task.dueDate;
        task.attachments=req.body.attachments||task.attachments;

        if(req.body.assignedTo){
            if (!Array.isArray(req.body.assignedTo)) {
                return res.status(400).json({ message: 'assignedTo must be an array of user IDs' });
            }
            task.assignedTo=req.body.assignedTo;
        }
    
       
        await task.save();
        res.status(200).json(task);
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const deleteTask = async (req, res) => {
    try {
        const task=await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }
        await task.deleteOne();
        res.status(200).json({message:'Task deleted successfully'});
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const updateTaskStatus = async (req, res) => {

    try {
        const task=await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }
        const isAssigned=task.assignedTo.some(userId=>userId.toString()===req.user._id.toString());
        if(!isAssigned && req.user.role !=='admin'){
            return res.status(403).json({message:'You are not authorized to update the status of this task'});
        }
        task.status=req.body.status||task.status;
        if (task.status==='completed') {
            task.todos.forEach(todo=>todo.completed=true);
            task.progress=100;
        }
        await task.save();
        res.status(200).json({message:'Task status updated successfully',task});
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const updatetaskchecklist = async (req, res) => {
    try {
        const{todos}=req.body;

        const task=await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message:'Task not found'});
        }

        if (!task.assignedTo.includes(req.user._id) && !req.user.role==='admin') {
            return res.status(403).json({message:'You are not authorized to update the checklist of this task'});
            
        }
        //update todos
        task.todos=todos;
        //update progress
        const completedCounts=task.todos.filter(item=>item.completed).length;
        total=task.todos.length;
        task.progress= total===0 ? 0 : Math.round((completedCounts/total)*100);
        if (task.progress===100) {
            task.status='completed';
            
        }else if (task.progress>0 && task.progress<100) {
            task.status='in-progress';
        }else{
            task.status='pending';
        }

        await task.save();
        const updatedTask=await Task.findById(req.params.id).populate('assignedTo', "name email ProfileImageurl ");
        res.status(200).json({message:'Task checklist updated successfully',task:updatedTask});
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const getdishboarddata = async (req, res) => {
    try {
        //fetch overall task statistics
        const totalTasks=await Task.countDocuments({});
        const pendingTasks=await Task.countDocuments({status:'pending'});
        const inprogressTasks=await Task.countDocuments({status:'in-progress'});
        const completedTasks=await Task.countDocuments({status:'completed'});
        const overdueTasks=await Task.countDocuments({dueDate:{$lt:new Date()},status:{$ne:'completed'}});

        //ensure all statuses are  in
        const taskStatuses=['pending','in-progress','completed'];
        const taskDistrbutionRaw=await Task.aggregate([
            {
                $group:{
                    _id:'$status',
                    count:{$sum:1}
                }
            }
        ]);
        const taskDistribution=taskStatuses.reduce((acc,status)=>{
            const formatekey=status.replace(/-/g,'_');
            acc[formatekey]=taskDistrbutionRaw.find(item=>item._id===status)?.count ||0;
            return acc;
        },{});
        taskDistribution['all']=totalTasks;//add all key

        //ensure all priorities are included
        const priorities=['low','medium','high'];
        const priorityDistributionRaw=await Task.aggregate([
            {
                $group:{
                    _id:'$priority',
                    count:{$sum:1}
                }
            }
        ]);
        const priorityDistribution=priorities.reduce((acc,priority)=>{
            const formatekey=priority;
            acc[formatekey]=priorityDistributionRaw.find(item=>item._id===priority)?.count ||0;
            return acc;
        },{});
        //fetch recent tasks
        const recentTasks=await Task.find({}).sort({createdAt:-1}).limit(10).populate('assignedTo', "name email ProfileImageurl ");
        //send response
        res.status(200).json({statistics:{
            totalTasks,
            pendingTasks,
            inprogressTasks,
            completedTasks,
            overdueTasks
        },
        chart:{
        taskDistribution,
        priorityDistribution},
        recentTasks
        });


    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

const getuserdishboarddata = async (req, res) => {
    try {
        const userId=req.user._id;
        //fetch overall task statistics for the user
        const totalTasks=await Task.countDocuments({assignedTo:userId});
        const pendingTasks=await Task.countDocuments({assignedTo:userId,status:'pending'});
        const inprogressTasks=await Task.countDocuments({assignedTo:userId,status:'in-progress'});
        const completedTasks=await Task.countDocuments({assignedTo:userId,status:'completed'});
        const overdueTasks=await Task.countDocuments({assignedTo:userId,dueDate:{$lt:new Date()},status:{$ne:'completed'}});
        //ensure all statuses are  included
        const taskStatuses=['pending','in-progress','completed'];
        const taskDistrbutionRaw=await Task.aggregate([
            {
                $match:{assignedTo:userId}
            },
            {
                $group:{
                    _id:'$status',
                    count:{$sum:1}
                }
            }
        ]);
        const taskDistribution=taskStatuses.reduce((acc,status)=>{
            const formatekey=status.replace(/-/g,'_');
            acc[formatekey]=taskDistrbutionRaw.find(item=>item._id===status)?.count ||0;
            return acc;
        },{});
        taskDistribution['all']=totalTasks;//add all key
        //ensure all priorities are included
        const priorities=['low','medium','high'];
        const priorityDistributionRaw=await Task.aggregate([
            {
                $match:{assignedTo:userId}
            },
            {
                $group:{
                    _id:'$priority',
                    count:{$sum:1}
                }
            }
        ]);
        const priorityDistribution=priorities.reduce((acc,priority)=>{
            const formatekey=priority;
            acc[formatekey]=priorityDistributionRaw.find(item=>item._id===priority)?.count ||0;
            return acc;
        },{});

        //fetch recent tasks
        const recentTasks=await Task.find({assignedTo:userId}).sort({createdAt:-1}).limit(10).populate('assignedTo', "name email ProfileImageurl ");
        //send response
        res.status(200).json({statistics:{
            totalTasks,
            pendingTasks,
            inprogressTasks,
            completedTasks,
            overdueTasks
        },
        chart:{
        taskDistribution,
        priorityDistribution},
        recentTasks
        });
        
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error' , error: error.message});
        
    }
}

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    updatetaskchecklist,
    getdishboarddata,
    getuserdishboarddata
} 

