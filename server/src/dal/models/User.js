const mongoose = require('mongoose');
const ROLES = require('../../shared/constants/roles');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, minlength: 2, maxlength: 50 },
        email: { type: String, required: true, trim: true, unique: true, lowercase: true },
        password: { type: String, required: true, select: false },
        role: { type: String, enum: Object.values(ROLES), default: ROLES.EMPLOYEE },
        phone: { type: String, trim: true },
        avatar: { type: String },
        isActive:{ type: Boolean, default: true},
    },{timestamps: true}
);

module.exports = mongoose.model('User', userSchema);