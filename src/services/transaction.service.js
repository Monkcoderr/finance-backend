const Transaction = require('../models/Transaction');
const ApiError = require('../utils/ApiError');
const { PAGINATION } = require('../utils/constants');

const createTransaction = async (data, userId) => {
  const transaction = await Transaction.create({ ...data, createdBy: userId });
  return transaction;
};

const getAllTransactions = async (query) => {
  const page = parseInt(query.page, 10) || PAGINATION.DEFAULT_PAGE;
  const limit = parseInt(query.limit, 10) || PAGINATION.DEFAULT_LIMIT;
  const skip = (page - 1) * limit;

  const filter = { isDeleted: false };
  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;
  
  if (query.startDate || query.endDate) {
    filter.date = {};
    if (query.startDate) filter.date.$gte = new Date(query.startDate);
    if (query.endDate) filter.date.$lte = new Date(query.endDate);
  }

  const sortField = query.sortBy || 'date';
  const sortOrder = query.order === 'asc' ? 1 : -1;

  const transactions = await Transaction.find(filter)
    .populate('createdBy', 'name email')
    .sort({ [sortField]: sortOrder })
    .skip(skip)
    .limit(limit);

  const total = await Transaction.countDocuments(filter);
  const totalPages = Math.ceil(total / limit);

  return {
    transactions,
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

const getTransactionById = async (id) => {
  const transaction = await Transaction.findOne({ _id: id, isDeleted: false }).populate('createdBy', 'name email');
  if (!transaction) {
    throw new ApiError(404, 'Transaction not found');
  }
  return transaction;
};

const updateTransaction = async (id, updateData) => {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  ).populate('createdBy', 'name email');

  if (!transaction) {
    throw new ApiError(404, 'Transaction not found');
  }

  return transaction;
};

const deleteTransaction = async (id) => {
  const transaction = await Transaction.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!transaction) {
    throw new ApiError(404, 'Transaction not found');
  }

  return transaction;
};

module.exports = {
  createTransaction,
  getAllTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction
};
