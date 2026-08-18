const mongoose = require('mongoose');
const userRole = require('../utils/user_role');
const validator = require('validator');
const user = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [validator.isEmail, 'Please enter a valid email address'],
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String,
    },
    role: {
        type: String,
        enum: [userRole.ADMIN, userRole.USER],
        default: userRole.USER
    },
    avatar: {
        type: String,
        default: '/uploads/profile.jpg'
    }
})


module.exports = mongoose.model('User', user);