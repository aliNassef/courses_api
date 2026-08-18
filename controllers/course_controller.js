const Course = require('../models/course_model');
const { validationResult } = require('express-validator');
const { SUCCESS, FAIL } = require('../utils/http_status_text');
const appError = require('../utils/app_error');
const asyncWrapper = require('../middleware/async_wrapper');

const getCourses = async (req, res) => {
    const query = req.query;
    const limit = +query.limit || 10;
    const page = +query.page || 1;
    const skip = (page - 1) * limit;
    const courses = await Course.find({}, { "__v": false }).limit(limit).skip(skip);
    res.status(200).json({
        status: SUCCESS,
        data: { courses }
    })
};

const getCourseById = asyncWrapper(async (req, res, next) => {
    const id = req.params.id;
    const course = await Course.findById(id);
    if (!course) {
        const error = appError.create('course not found', 404, FAIL);
        return next(error);
    }
    res.status(200).json({
        status: SUCCESS,
        data: { course }
    })
});

const addNewCourse = asyncWrapper(async (req, res, next) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const error = appError.create(errors.array()[0].msg, 400, FAIL);
        return next(error);
    }

    const newCourse = new Course(req.body);
    await newCourse.save();
    res.status(201).json({
        status: SUCCESS,
        data: { course: newCourse }
    })
});


const updateCourse = asyncWrapper(async (req, res, next) => {
    const id = req.params.id;
    console.log(req.body);

    const course = await Course.findByIdAndUpdate(id, { $set: { ...req.body }, }, { new: true });

    if (!course) {
        return next(appError.create('course not found', 404, FAIL));
    }

    res.status(200).json({
        status: SUCCESS,
        data: { course }
    })
})


const deleteCourse = asyncWrapper(async (req, res, next) => {
    const id = req.params.id;
    const course = await Course.findByIdAndDelete(id);
    if (!course) {
        const error = appError.create('course not found', 404, FAIL);
        return next(error);
    }
    res.status(200).json({
        status: SUCCESS,
        data: null
    })
});
module.exports = {
    getCourses,
    getCourseById,
    addNewCourse,
    updateCourse,
    deleteCourse
};
