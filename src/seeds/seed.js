const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const env = require('../config/env');
const { ROLES, TRANSACTION_TYPES, CATEGORIES } = require('../utils/constants');

const seedData = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    console.log('MongoDB connected for seeding');

    await User.deleteMany();
    await Transaction.deleteMany();
    console.log('Cleared existing data');

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@finance.app',
      password,
      role: ROLES.ADMIN
    });

    await User.create({
      name: 'Financial Analyst',
      email: 'analyst@finance.app',
      password,
      role: ROLES.ANALYST
    });

    await User.create({
      name: 'Report Viewer',
      email: 'viewer@finance.app',
      password,
      role: ROLES.VIEWER
    });

    console.log('Test users created');

    const adminId = admin._id;

    const baseDate = new Date();
    
    const getRandomAmount = (min, max) => Math.floor(Math.random() * (max - min) + min) + 0.5;
    const getRandomDate = (monthsAgo) => {
      const date = new Date(baseDate);
      date.setMonth(date.getMonth() - Math.floor(Math.random() * monthsAgo));
      date.setDate(Math.floor(Math.sortedRandom ? Math.random() : Math.random() * 28) + 1);
      return date;
    };

    const transactions = [
      { amount: 5000, type: TRANSACTION_TYPES.INCOME, category: CATEGORIES.SALARY, date: getRandomDate(2), description: 'Monthly Salary', createdBy: adminId },
      { amount: 1200, type: TRANSACTION_TYPES.INCOME, category: CATEGORIES.FREELANCE, date: getRandomDate(3), description: 'Client project', createdBy: adminId },
      { amount: 300, type: TRANSACTION_TYPES.INCOME, category: CATEGORIES.INVESTMENT, date: getRandomDate(4), description: 'Dividend', createdBy: adminId },
      { amount: 1500, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.RENT, date: getRandomDate(1), description: 'Apartment rent', createdBy: adminId },
      { amount: 200, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.UTILITIES, date: getRandomDate(1), description: 'Electricity and water', createdBy: adminId },
      { amount: 450, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: getRandomDate(1), description: 'Groceries', createdBy: adminId },
      { amount: 120, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.ENTERTAINMENT, date: getRandomDate(2), description: 'Movie night', createdBy: adminId },
      { amount: 80, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.HEALTHCARE, date: getRandomDate(3), description: 'Pharmacy', createdBy: adminId },
      { amount: 350, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.TRAVEL, date: getRandomDate(4), description: 'Weekend getaway', createdBy: adminId },
      { amount: 250, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.SHOPPING, date: getRandomDate(2), description: 'New clothes', createdBy: adminId },
      { amount: 500, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.EDUCATION, date: getRandomDate(6), description: 'Online course', createdBy: adminId },
      { amount: 60, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.OTHER, date: getRandomDate(1), description: 'Miscellaneous', createdBy: adminId },
      { amount: 5200, type: TRANSACTION_TYPES.INCOME, category: CATEGORIES.SALARY, date: getRandomDate(1), description: 'Monthly Salary', createdBy: adminId },
      { amount: 420, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.FOOD, date: getRandomDate(0), description: 'Groceries', createdBy: adminId },
      { amount: 150, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.ENTERTAINMENT, date: getRandomDate(0), description: 'Concert tickets', createdBy: adminId },
      { amount: 1500, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.RENT, date: getRandomDate(0), description: 'Apartment rent', createdBy: adminId },
      { amount: 220, type: TRANSACTION_TYPES.EXPENSE, category: CATEGORIES.UTILITIES, date: getRandomDate(0), description: 'Internet and heating', createdBy: adminId },
      { amount: 850, type: TRANSACTION_TYPES.INCOME, category: CATEGORIES.FREELANCE, date: getRandomDate(1), description: 'Consulting', createdBy: adminId }
    ];

    await Transaction.insertMany(transactions);
    console.log('Sample transactions created');

    console.log('\n--- Seeding complete ---');
    console.log(`Created 3 test users and ${transactions.length} transactions.`);
    console.log('Test Credentials:');
    console.log('Admin:   admin@finance.app   / password123');
    console.log('Analyst: analyst@finance.app / password123');
    console.log('Viewer:  viewer@finance.app  / password123');
    console.log('------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('Error with seed data:');
    console.error(error);
    process.exit(1);
  }
};

seedData();
