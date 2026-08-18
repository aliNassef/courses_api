const User = require('../models/user_model');
const httpStatusText = require('../utils/http_status_text');
const asyncWrapper = require('../middleware/async_wrapper');
const appError = require('../utils/app_error');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const generateJWT = require('../utils/generate_jwt');
const getAllUsers = asyncWrapper(async (req, res) => {
    const limit = req.query.limit || 10;
    const page = req.query.page || 1;
    const skip = limit * (page - 1);
    const users = await User.find({}, { "__v": false, "password": 0 }).limit(limit).skip(skip);
    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: { users }
    })
});



const registerUser = asyncWrapper(async (req, res, next) => {

    const { firstName, lastName, email, password, role } = req.body;
    const oldUser = await User.findOne({ email });
    if (oldUser) {
        const error = appError.create('Email already exists', 400, httpStatusText.FAIL);
        return next(error);
    }
    const hasedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ firstName, lastName, email, password: hasedPassword, role });
    if (req.file) {
        newUser.avatar = '/uploads/' + req.file.filename;
    }
    const token = await generateJWT({ id: newUser._id, role });
    newUser.token = token;
    await newUser.save();
    res.status(201).json({
        status: httpStatusText.SUCCESS,
        data: { user: newUser }
    })
});




const loginUser = asyncWrapper(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        const error = appError.create('User not found', 400, httpStatusText.FAIL);
        return next(error);
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        const error = appError.create('Invalid password', 400, httpStatusText.FAIL);
        return next(error);
    }
    const token = await generateJWT({ email, role: user.role });

    res.status(200).json({
        status: httpStatusText.SUCCESS,
        data: { token }
    })
});


module.exports = { getAllUsers, registerUser, loginUser };