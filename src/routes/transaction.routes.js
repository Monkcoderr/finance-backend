const express = require('express');
const {
  createTransaction,
  getAllTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transaction.controller');
const protect = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const {
  createTransactionSchema,
  updateTransactionSchema,
  queryTransactionSchema
} = require('../validators/transaction.validator');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), validate(queryTransactionSchema, 'query'), getAllTransactions)
  .post(authorize(ROLES.ADMIN), validate(createTransactionSchema), createTransaction);

router.route('/:id')
  .get(authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), getTransactionById)
  .put(authorize(ROLES.ADMIN), validate(updateTransactionSchema), updateTransaction)
  .delete(authorize(ROLES.ADMIN), deleteTransaction);

module.exports = router;
