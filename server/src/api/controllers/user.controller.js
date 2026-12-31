const userService = require('../../bl/user.service');
const { sendSuccess } = require('../../shared/utils/apiResponse');

const getAll = async (req, res) => {
    const users = await userService.getAll(req.query.role);
    return sendSuccess(res, users, 200);
}

const getById = async (req, res) => {
    const user = await userService.getById(req.params.id);
    return sendSuccess(res, user, 200);
}

const create = async (req, res) => {
    const user = await userService.create(req.body);
    return sendSuccess(res, user, 201);
}

const update = async(req, res) =>{
    const user = await userService.update(req.params.id, req.body, req.user);
    return sendSuccess(res, user, 200);
}

const remove = async (req, res) => {
    const user = await userService.deactivate(req.params.id, req.user);
    return sendSuccess(res, user);
}

module.exports = { getAll, getById, create, update, remove}