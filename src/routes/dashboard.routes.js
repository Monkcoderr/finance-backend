const express = require('express');
const { getSummary, getCategorySummary, getMonthlyTrends, getRecentTransactions } = require('../controllers/dashboard.controller');
const protect = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);

router.get('/summary', getSummary);

router.use(authorize(ROLES.ADMIN, ROLES.ANALYST));
router.get('/category-summary', getCategorySummary);
router.get('/trends', getMonthlyTrends);
router.get('/recent', authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER), getRecentTransactions);

module.exports = router;
