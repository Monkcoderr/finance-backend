const Transaction = require('../models/Transaction');
const { TRANSACTION_TYPES } = require('../utils/constants');

const getSummary = async () => {
  const result = await Transaction.aggregate([
    {
      $match: { isDeleted: false }
    },
    {
      $group: {
        _id: '$type',
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    }
  ]);

  let totalIncome = 0;
  let totalExpense = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  result.forEach((item) => {
    if (item._id === TRANSACTION_TYPES.INCOME) {
      totalIncome = item.totalAmount;
      incomeCount = item.count;
    } else if (item._id === TRANSACTION_TYPES.EXPENSE) {
      totalExpense = item.totalAmount;
      expenseCount = item.count;
    }
  });

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    totalTransactions: incomeCount + expenseCount,
    incomeCount,
    expenseCount
  };
};

const getCategorySummary = async () => {
  const result = await Transaction.aggregate([
    {
      $match: { isDeleted: false }
    },
    {
      $group: {
        _id: { type: '$type', category: '$category' },
        totalAmount: { $sum: '$amount' },
        averageAmount: { $avg: '$amount' },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { totalAmount: -1 }
    }
  ]);

  const incomeCategories = [];
  const expenseCategories = [];

  result.forEach((item) => {
    const data = {
      category: item._id.category,
      totalAmount: item.totalAmount,
      averageAmount: item.averageAmount,
      count: item.count
    };

    if (item._id.type === TRANSACTION_TYPES.INCOME) {
      incomeCategories.push(data);
    } else {
      expenseCategories.push(data);
    }
  });

  return { incomeCategories, expenseCategories };
};

const getMonthlyTrends = async () => {
  const result = await Transaction.aggregate([
    {
      $match: { isDeleted: false }
    },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type'
        },
        totalAmount: { $sum: '$amount' }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    }
  ]);

  const trendsMap = new Map();

  result.forEach((item) => {
    const monthStr = `${item._id.year}-${String(item._id.month).padStart(2, '0')}`;
    if (!trendsMap.has(monthStr)) {
      trendsMap.set(monthStr, { month: monthStr, income: 0, expense: 0, net: 0 });
    }

    const current = trendsMap.get(monthStr);
    if (item._id.type === TRANSACTION_TYPES.INCOME) {
      current.income += item.totalAmount;
      current.net += item.totalAmount;
    } else {
      current.expense += item.totalAmount;
      current.net -= item.totalAmount;
    }
  });

  return Array.from(trendsMap.values());
};

const getRecentTransactions = async (limit = 10) => {
  const transactions = await Transaction.find({ isDeleted: false })
    .populate('createdBy', 'name email')
    .sort({ date: -1 })
    .limit(limit);

  return transactions;
};

module.exports = {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
  getRecentTransactions
};
