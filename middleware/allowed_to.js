const appError = require('../utils/app_error');


module.exports = (role) => {
    console.log("role ", role);
    return (req, res, next) => {
        console.log("req.role ", req.user);
        if (req.user.role === role) {
            next();
        } else {
            const error = appError.create('You are not allowed to access this route', 401);
            next(error);
        }
    }
}