const joi = require('joi');
const ROLES = require('../../shared/constants/roles')

const createUserSchema = joi.object({
    name: joi.string().trim().min(2).max(50).required(),
    email: joi.string().trim().email().lowercase().required(),
    password: joi.string().min(8).max(72).required(),
    phone: joi.string().trim(),
    role: joi.string().valid(...Object.values(ROLES)).required(),
});


const updateUserSchema = joi.object({
    name: joi.string().trim().min(2).max(50),
    email: joi.string().trim().email().lowercase(),
    password: joi.string().min(8).max(72),
    phone: joi.string().trim(),
    role: joi.string().valid(...Object.values(ROLES)),
    isActive: joi.boolean()
}).min(1);

module.exports = { createUserSchema, updateUserSchema };