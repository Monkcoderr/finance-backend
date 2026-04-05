const Joi = require('joi');
const { TRANSACTION_TYPES_ARRAY, CATEGORIES_ARRAY } = require('../utils/constants');

const createTransactionSchema = Joi.object({
  amount: Joi.number().positive().required(),
  type: Joi.string().valid(...TRANSACTION_TYPES_ARRAY).required(),
  category: Joi.string().valid(...CATEGORIES_ARRAY).required(),
  date: Joi.date().max('now').required(),
  description: Joi.string().max(500).optional()
});

const updateTransactionSchema = Joi.object({
  amount: Joi.number().positive().optional(),
  type: Joi.string().valid(...TRANSACTION_TYPES_ARRAY).optional(),
  category: Joi.string().valid(...CATEGORIES_ARRAY).optional(),
  date: Joi.date().max('now').optional(),
  description: Joi.string().max(500).optional()
}).min(1);

const queryTransactionSchema = Joi.object({
  type: Joi.string().valid(...TRANSACTION_TYPES_ARRAY).optional(),
  category: Joi.string().valid(...CATEGORIES_ARRAY).optional(),
  startDate: Joi.date().optional(),
  endDate: Joi.date().min(Joi.ref('startDate')).optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
  sortBy: Joi.string().valid('date', 'amount', 'createdAt').optional(),
  order: Joi.string().valid('asc', 'desc').optional()
});

module.exports = {
  createTransactionSchema,
  updateTransactionSchema,
  queryTransactionSchema
};
