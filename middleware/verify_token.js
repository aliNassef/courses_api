const jwt = require('jsonwebtoken');
const appError = require('../utils/app_error');
const httpStatusText = require('../utils/http_status_text');

module.exports = (req, res, next) => {
    // console.log("headers ", req.headers);
    const header = req.headers['Authorization'] || req.headers['authorization'];
    const token = header && header.split(' ')[1];
    if (!token) {
        const error = appError.create('Token is missing', 401, httpStatusText.FAIL);
        return next(error);
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (exc) {
        const error = appError.create('Invalid token ' + exc.message, 401, httpStatusText.FAIL);
        return next(error);
    }
}