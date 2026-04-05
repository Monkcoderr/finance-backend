const Joi = require('joi');
const { ROLES_ARRAY } = require('../utils/constants');

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  email: Joi.string().email().optional(),
  role: Joi.string().valid(...ROLES_ARRAY).optional(),
  isActive: Joi.boolean().optional()
}).min(1);

const updateStatusSchema = Joi.object({
  isActive: Joi.boolean().required()
});

module.exports = {
  updateUserSchema,
  updateStatusSchema
};
