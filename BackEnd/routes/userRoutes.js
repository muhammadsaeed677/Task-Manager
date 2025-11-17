const express = require('express');
const { protect, adminonly } = require('../middelwares/authmiddelware');
const { getUsers, getUserById, deleteUser } = require('../controllers/userController');


const router = express.Router();


router.get('/getallusers',protect,adminonly,getUsers)  ;

router.get('/:id',protect,getUserById)  ;

router.delete('/:id',protect,adminonly,deleteUser)  ;
module.exports = router;