const dashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const getSummary = asyncHandler(async (req, res) => {
  const data = await dashboardService.getSummary();
  res.status(200).json(new ApiResponse(200, data, 'Dashboard summary fetched successfully'));
});

const getCategorySummary = asyncHandler(async (req, res) => {
  const data = await dashboardService.getCategorySummary();
  res.status(200).json(new ApiResponse(200, data, 'Category summary fetched successfully'));
});

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const data = await dashboardService.getMonthlyTrends();
  res.status(200).json(new ApiResponse(200, data, 'Monthly trends fetched successfully'));
});

const getRecentTransactions = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 10;
  const data = await dashboardService.getRecentTransactions(limit);
  res.status(200).json(new ApiResponse(200, data, 'Recent transactions fetched successfully'));
});

module.exports = {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
  getRecentTransactions
};
