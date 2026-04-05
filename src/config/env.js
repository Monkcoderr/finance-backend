const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/finance-dashboard',
  jwt: {
    secret: process.env.JWT_SECRET || 'dev-secret-key-change-in-prod',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100
  }
};

module.exports = env;
