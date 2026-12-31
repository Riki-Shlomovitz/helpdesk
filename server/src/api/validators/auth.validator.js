const joi = require('joi');

const registerSchema = joi.object({
    name: joi.string().trim().min(2).max(50).required(),
    email: joi.string().trim().email().lowercase().required(),
    password: joi.string().min(8).max(72).required(),
    phone: joi.string().trim()
})

const loginSchema = joi.object({
    email: joi.string().trim().email().lowercase().required(),
    password: joi.string().max(72).required(),
})
module.exports = { registerSchema, loginSchema };