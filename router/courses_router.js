const express = require('express')
const { body, } = require('express-validator');
const coursesController = require('../controllers/course_controller.js');
const router = express.Router();
const verifyToken = require('../middleware/verify_token');
const allowedTo = require('../middleware/allowed_to');

const userRole = require('../utils/user_role');






router.get('/', verifyToken, coursesController.getCourses)

router.get('/:id', verifyToken, coursesController.getCourseById);



router.post('/',
    [
        body('name')
            .notEmpty()
            .withMessage('name is required')
            .isLength({ min: 2 }),
        body('price').isNumeric().withMessage('price must be numeric')
            .notEmpty()
            .withMessage('price is required'),
    ], verifyToken, coursesController.addNewCourse,
)

router.patch('/:id', verifyToken, coursesController.updateCourse)


router.delete('/:id', verifyToken, allowedTo(userRole.ADMIN), coursesController.deleteCourse)

module.exports = router;