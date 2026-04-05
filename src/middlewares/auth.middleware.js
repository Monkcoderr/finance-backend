const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const env = require('../config/env');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new ApiError(401, 'Not authorized to access this route');
    }

    const decoded = jwt.verify(token, env.jwt.secret);

    const user = await User.findById(decoded.id);

    if (!user) {
      throw new ApiError(401, 'The user belonging to this token does no longer exist.');
    }

    if (!user.isActive || user.isDeleted) {
      throw new ApiError(401, 'User account is deactivated or deleted.');
    }

    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(401, 'Not authorized to access this route'));
  }
};

module.exports = protect;
