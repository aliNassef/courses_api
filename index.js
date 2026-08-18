const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const coursesRouter = require('./router/courses_router');
const DB = require('./data/courses');
const path = require('path');
require('dotenv').config();
const httpStatusText = require('./utils/http_status_text');
const userRouter = require('./router/user_router');



app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/courses', coursesRouter);
app.use('/api/users', userRouter);
app.use((req, res) => {
    res.status(404).json({
        status: httpStatusText.FAIL,
        message: 'Not Found Route'
    })
})

app.use((error, req, res, next) => {
    console.error(error.message);
    res.status(error.statusCode || 500).json({
        status: error.statusText || httpStatusText.FAIL,
        code: error.statusCode || 500,
        message: error.message
    })
})
console.log('Server is running on port', process.env.PORT);
DB.connectToMongoDB()
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log('Server Is Running on Port 5000');
        })
    })
    .catch((error) => {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    });

