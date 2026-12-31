const AppError = require('../shared/utils/AppError');
const { hashPassword, comparePassword } = require('../shared/utils/password');
const { createToken, verifyToken } = require('../shared/utils/token');
const userRepository = require('../dal/repositories/user.repository');

const withoutPassword = (user) => {
    const { password, ...rest } = user.toObject();
    return rest;
};
const register = async (data) => {
    const exists = await userRepository.findByEmail(data.email);
    if (exists) {
        throw new AppError('Email already exists', 409);
    }

    const password = await hashPassword(data.password);
    const user = await userRepository.create({ ...data, password });
    return withoutPassword(user);
};

const login = async ({ email, password }) => {
    const user = await userRepository.findByEmail(email);
    if (!user || !user.isActive) {
        throw new AppError('Invalid email or password', 401);
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
        throw new AppError('Invalid email or password', 401);
    }

    return { token: createToken(user), user: withoutPassword(user) };
};

const getUserByToken = async (token) => {
    const payload = verifyToken(token);
    const user = await userRepository.findById(payload.id);
    if (!user || !user.isActive)
        throw new AppError('Authentication required', 401);
    return user;
}
module.exports = { register, login, getUserByToken };