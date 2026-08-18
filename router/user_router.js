const express = require('express');
const router = express.Router();
const User = require('../models/user_model');
const httpStatusText = require('../utils/http_status_text');
const userController = require('../controllers/user_controller');
const verifyToken = require('../middleware/verify_token');
const multer = require('multer')
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads')
    },
    filename: function (req, file, cb) {
        const ext = file.mimetype.split('/')[1]
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, (file.fieldname + '-' + uniqueSuffix), '.' + ext)
    }
})

const upload = multer({ storage: storage })
router.post('/register', upload.single('avatar'), userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/', verifyToken, userController.getAllUsers,);
module.exports = router;
