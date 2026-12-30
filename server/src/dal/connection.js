const mongoose = require('mongoose');
const env = require('../shared/config/env')

const connectDB = async () => {
    await mongoose.connect(env.mongoUri);
    console.log('MongoDB connected');
};

module.exports = { connectDB }