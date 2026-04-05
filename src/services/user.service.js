const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { PAGINATION } = require('../utils/constants');

const getAllUsers = async (query) => {
  const page = parseInt(query.page, 10) || PAGINATION.DEFAULT_PAGE;
  const limit = parseInt(query.limit, 10) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const users = await User.find({ isDeleted: false })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await User.countDocuments({ isDeleted: false });
  const totalPages = Math.ceil(total / limit);

  return {
    users,
    pagination: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  };
};

const getUserById = async (id) => {
  const user = await User.findOne({ _id: id, isDeleted: false });
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  return user;
};

const updateUser = async (id, currentUserId, updateData) => {
  if (id === currentUserId && updateData.role) {
    throw new ApiError(400, 'Users cannot change their own role');
  }

  const user = await User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
};

const updateUserStatus = async (id, currentUserId, isActive) => {
  if (id === currentUserId) {
    throw new ApiError(400, 'Users cannot deactivate their own account');
  }

  const user = await User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isActive },
    { new: true }
  );

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
};

const deleteUser = async (id, currentUserId) => {
  if (id === currentUserId) {
    throw new ApiError(400, 'Users cannot delete their own account');
  }

  const user = await User.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true, isActive: false },
    { new: true }
  );

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  updateUserStatus,
  deleteUser
};
