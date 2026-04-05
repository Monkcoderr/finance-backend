const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn
  });
};

const register = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    throw new ApiError(400, 'Email already in use');
  }

  const user = await User.create(userData);
  const token = generateToken(user._id, user.role);

  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

const login = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.isActive || user.isDeleted) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = generateToken(user._id, user.role);
  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return user;
};

module.exports = {
  register,
  login,
  getProfile
};
