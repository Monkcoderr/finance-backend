const userService = require('../services/user.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getAllUsers = asyncHandler(async (req, res) => {
  const data = await userService.getAllUsers(req.query);
  res.status(200).json(new ApiResponse(200, data, 'Users fetched successfully'));
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.status(200).json(new ApiResponse(200, user, 'User fetched successfully'));
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.user.id, req.body);
  res.status(200).json(new ApiResponse(200, user, 'User updated successfully'));
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.updateUserStatus(req.params.id, req.user.id, req.body.isActive);
  res.status(200).json(new ApiResponse(200, user, 'User status updated successfully'));
});

const deleteUser = asyncHandler(async (req, res) => {
  await userService.deleteUser(req.params.id, req.user.id);
  res.status(200).json(new ApiResponse(200, null, 'User deleted successfully'));
});

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  updateUserStatus,
  deleteUser
};
