const jwt = require('jsonwebtoken');
const env = require('../config/env');

const createToken = (user) =>{
return jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });}

const verifyToken = (token) =>{
    return jwt.verify(token, env.jwtSecret);
}

module.exports = { createToken , verifyToken};