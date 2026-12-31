const express = require('express');
const ROLES = require('../../shared/constants/roles');
const { authenticate } = require('../middlewares/authenticate');
const { authorize } = require('../middlewares/authorize');
const { validate } = require('../middlewares/validate');
const { createUserSchema, updateUserSchema } = require('../validators/user.validator');
const userController = require('../controllers/user.controller');

const router = express.Router();

router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/', userController.getAll);

router.post('/', validate(createUserSchema), userController.create);

router.get('/:id', userController.getById);

router.patch('/:id', validate(updateUserSchema), userController.update);

router.delete('/:id', userController.remove);

module.exports = router;