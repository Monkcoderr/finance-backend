const mongoose = require('mongoose');
const { TRANSACTION_TYPES_ARRAY, CATEGORIES_ARRAY } = require('../utils/constants');

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    type: {
      type: String,
      enum: TRANSACTION_TYPES_ARRAY,
      required: true
    },
    category: {
      type: String,
      enum: CATEGORIES_ARRAY,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    description: {
      type: String,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    isDeleted: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

transactionSchema.index({ type: 1, category: 1 });
transactionSchema.index({ date: -1 });
transactionSchema.index({ createdBy: 1 });
transactionSchema.index({ isDeleted: 1 });

const Transaction = mongoose.model('Transaction', transactionSchema);
module.exports = Transaction;
