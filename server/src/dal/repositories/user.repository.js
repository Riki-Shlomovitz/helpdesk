const User = require('../models/User');

const findByEmail = (email) => {
  return User.findOne({ email }).select('+password');
};

const findById = (id) => {
  return User.findById(id);
};

const create = (data) => {
  return User.create(data);
};

const findAll = (filter) => {
  return User.find(filter).sort({ createdAt: -1 });
};

const updateById = (id, data) => {
  return User.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
};

module.exports = { findByEmail, findById, create, findAll, updateById };