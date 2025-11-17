const User = require('../models/user');
const Task = require('../models/task');
const exceljs = require('exceljs');

// Generate Report
// Private route
// Admin only
const generateTaskReport = async (req, res) => {
    try {
        const tasks=await Task.find().populate('assignedTo', 'name email');
        const workbook = new exceljs.Workbook();
        const worksheet = workbook.addWorksheet('Task Report');
        worksheet.columns = [
            {header: 'ID', key: '_id', width: 30 },
            { header: 'Title', key: 'title', width: 30 },
            { header: 'Description', key: 'description', width: 50 },
            { header: 'Priority', key: 'priority', width: 15 },
            { header: 'Status', key: 'status', width: 15 },
            { header: 'Due Date', key: 'dueDate', width: 20 },
            { header: 'Assigned To', key: 'assignedTo', width: 30 },

        ];
        tasks.forEach((task) => {
            const assignedTo=task.assignedTo.map((user)=>`${user.name} (${user.email})`).join(', ');

            worksheet.addRow({
                _id: task._id.toString(),
                title: task.title,
                description: task.description,
                priority: task.priority,
                status: task.status,
                dueDate: task.dueDate.toISOString().split('T')[0],
                assignedTo: assignedTo
            });
        });

        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=' + 'task_report.xlsx'
        );  
        await workbook.xlsx.write(res);
        res.status(200).end();
            
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
        
    }
}

const generateUserReport = async (req, res) => {
    try {
        const users=await User.find().select('name email _id');
        const usertasks=await Task.find().populate('assignedTo', 'name email _id');
        const usertaskmap={};

        users.forEach((user) => {
            usertaskmap[user._id]={
                name: user.name,
                email: user.email,
                totalTasks: 0,
                completedTasks: 0,
                pendingTasks: 0,
                inProgressTasks: 0
            };
        });
            usertasks.forEach((task) => {
            task.assignedTo.forEach((user) => {
                if(usertaskmap[user._id]){
                    usertaskmap[user._id].totalTasks += 1;
                    if(task.status==='completed'){
                        usertaskmap[user._id].completedTasks += 1;
                    } else if(task.status==='pending'){
                        usertaskmap[user._id].pendingTasks += 1;
                    } else if(task.status==='in-progress'){
                        usertaskmap[user._id].inProgressTasks += 1;
                    }

                }
            });
        });

        const workbook = new exceljs.Workbook();
        const worksheet = workbook.addWorksheet('User Report');
        worksheet.columns = [
            {header: 'User ID', key: '_id', width: 30 },
            { header: 'Name', key: 'name', width: 30 },
            { header: 'Email', key: 'email', width: 30 },
            { header: 'Total Tasks', key: 'totalTasks', width: 15 },
            { header: 'Completed Tasks', key: 'completedTasks', width: 15 },
            { header: 'Pending Tasks', key: 'pendingTasks', width: 15 },
            { header: 'In-Progress Tasks', key: 'inProgressTasks', width: 15 },
        ];
        Object.values(usertaskmap).forEach((user) => {
            worksheet.addRow({
                _id: user._id,
                name: user.name,
                email: user.email,
                totalTasks: user.totalTasks,
                completedTasks: user.completedTasks,
                pendingTasks: user.pendingTasks,
                inProgressTasks: user.inProgressTasks
            });
        });

        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=' + 'user_report.xlsx'
        );  
        await workbook.xlsx.write(res);
        res.status(200).end();

        
        
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
        
    }
}

module.exports = {
    generateTaskReport,
    generateUserReport
};