const mongoose = require('mongoose');

const connectToMongoDB = async () => {

    const url = process.env.DB_URL;
    await mongoose.connect(url, { serverSelectionTimeoutMS: 10000 });

    console.log('Connected to MongoDB');
}



module.exports = { connectToMongoDB }