const ROLES = {
  ADMIN: 'admin',
  ANALYST: 'analyst',
  VIEWER: 'viewer'
};

const ROLES_ARRAY = Object.values(ROLES);

const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense'
};

const TRANSACTION_TYPES_ARRAY = Object.values(TRANSACTION_TYPES);

const CATEGORIES = {
  SALARY: 'salary',
  FREELANCE: 'freelance',
  INVESTMENT: 'investment',
  FOOD: 'food',
  RENT: 'rent',
  UTILITIES: 'utilities',
  ENTERTAINMENT: 'entertainment',
  HEALTHCARE: 'healthcare',
  TRAVEL: 'travel',
  SHOPPING: 'shopping',
  EDUCATION: 'education',
  OTHER: 'other'
};

const CATEGORIES_ARRAY = Object.values(CATEGORIES);

const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10
};

module.exports = {
  ROLES,
  ROLES_ARRAY,
  TRANSACTION_TYPES,
  TRANSACTION_TYPES_ARRAY,
  CATEGORIES,
  CATEGORIES_ARRAY,
  PAGINATION
};
