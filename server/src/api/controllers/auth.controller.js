const  authService  = require('../../bl/auth.service');
const { sendSuccess } = require('../../shared/utils/apiResponse')

const register = async (req, res) =>{
    const user = await authService.register(req.body);
    sendSuccess(res, user, 201);
}

const login = async (req, res) =>{
    const user = await authService.login(req.body);
    sendSuccess(res, user , 200)
}

module.exports = { register, login };