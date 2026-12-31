const AppError = require("../shared/utils/AppError");
const { hashPassword } = require('../shared/utils/password');
const userRepository = require('../dal/repositories/user.repository');

const getAll = async (role) => {
    const filter = role ? { role } : {};
    return await userRepository.findAll(filter);
}

const getById = async (id) => {
    const user = await userRepository.findById(id);
    if (!user)
        throw new AppError('User not found', 404);
    return user;
}

const create = async (data) => {
    const exists = await userRepository.findByEmail(data.email);
    if (exists) {
        throw new AppError('Email already exists', 409);
    }

    const password = await hashPassword(data.password);
    const user = await userRepository.create({ ...data, password });
    return userRepository.findById(user._id);
};

const update = async (id, data, currentUser) => {
    const isSelf = id === currentUser.id;
    if (isSelf && (data.role || data.isActive === false))
        throw new AppError('You cannot change your own role or status', 400);
    const changes = { ...data }
    if (data.password)
        changes.password = await hashPassword(data.password);
    const user = await userRepository.updateById(id, changes)
    if (!user)
        throw new AppError('User not found', 404);
    return user;
}

const deactivate = async (id, currentUser) =>{
    return await update(id, {isActive: false}, currentUser);
}

module.exports = { getAll, getById, create, update, deactivate };
