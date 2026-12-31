const mongoose = require('mongoose');
const env = require('../../shared/config/env');
const ROLES = require('../../shared/constants/roles');
const { hashPassword } = require('../../shared/utils/password');
const { connectDB } = require('../connection');
const User = require('../models/User');

const users = [
    { name: 'Admin', email: env.adminEmail, password: env.adminPassword, role: ROLES.ADMIN },
    { name: 'Technician', email: 'technician@gmail.com', password: 'Tech12345', role: ROLES.TECHNICIAN },
    { name: 'Employee', email: 'employee@gmail.com', password: 'Emp123456', role: ROLES.EMPLOYEE },
]

const seed = async () => {
    try {
        await connectDB();
        for (const user of users) {
            const exists = await User.findOne({ email: user.email });
            if (exists) {
                console.log(`Already exists: ${user.name}`);
                continue;
            }
            const password = await hashPassword(user.password);
            await User.create({ ...user, password });
            console.log(`Created: ${user.name}`);
        }
    }
    catch (error) {
        console.error('Seed failed:', error.message);
        process.exitCode = 1;
    }
    finally {
        await mongoose.disconnect();
    }
};

seed();