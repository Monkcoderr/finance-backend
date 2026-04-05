const express = require('express');
const {
  getAllUsers,
  getUserById,
  updateUser,
  updateUserStatus,
  deleteUser
} = require('../controllers/user.controller');
const protect = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { updateUserSchema, updateStatusSchema } = require('../validators/user.validator');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.use(protect);
router.use(authorize(ROLES.ADMIN));

router.route('/')
  .get(getAllUsers);

router.route('/:id')
  .get(getUserById)
  .put(validate(updateUserSchema), updateUser)
  .delete(deleteUser);

router.patch('/:id/status', validate(updateStatusSchema), updateUserStatus);

module.exports = router;
