const express = require('express');
const { protect, adminonly } = require('../middelwares/authmiddelware');
const { generateTaskReport, generateUserReport } = require('../controllers/reportController');


const router = express.Router();

router.get('/task',protect,adminonly,generateTaskReport);
router.get('/user',protect,adminonly,generateUserReport);
module.exports = router;