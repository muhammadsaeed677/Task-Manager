const express = require('express');
const { registerUser, loginUser, getUserProfile, updateUserProfile } = require('../controllers/authController');
const { protect } = require('../middelwares/authmiddelware');
const upload = require('../middelwares/uploadmiddelware');

const router = express.Router();



router.post('/registerUser',registerUser)
router.post('/loginUser',loginUser)
router.get('/getUserProfile',protect,getUserProfile)
router.put('/updateUserProfile',protect,updateUserProfile)

router.post('/uploadPic',upload.single('ProfileImage'),  (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
        
    }
    const profileImageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    res.status(200).json({ ProfileImageurl: profileImageUrl });
}
);
module.exports = router;
