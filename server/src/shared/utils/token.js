const jwt = require('jsonwebtoken');
const env = require('../config/env');

const createToken = (user) =>{
    return jwt.sign({ id: user._id, role: user.role }, {expiresIn: env.jwtExpiresIn});
}

const verifyToken = (token) =>{
    return jwt.verify(token, secret);
}

module.exports = { createToken , verifyToken};