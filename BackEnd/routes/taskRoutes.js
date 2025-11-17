const express = require('express');
const { protect, adminonly } = require('../middelwares/authmiddelware');
const { getdishboarddata, getuserdishboarddata, getTasks, getTaskById, createTask, updateTask, deleteTask, updateTaskStatus, updatetaskchecklist } = require('../controllers/taskController');

const router = express.Router();


router.get('/dishboard', protect,getdishboarddata)  ;
router.get('/userdishboard',protect,getuserdishboarddata)  ;

router.get('/',protect,getTasks);
router.get('/:id',protect,getTaskById);

router.post('/createtask',protect,adminonly,createTask);
router.put('/updatetask/:id',protect,updateTask);
router.delete('/deletetask/:id',protect,adminonly,deleteTask);
router.put('/updatetaskstatus/:id',protect,updateTaskStatus);
router.patch('/updatetaskchecklist/:id',protect,updatetaskchecklist);

module.exports = router;
