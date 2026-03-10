const express = require('express');
const roleController = require('../controllers/roleController');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/roles', roleController.create);
router.get('/roles', roleController.getAll);
router.get('/roles/:id', roleController.getById);
router.delete('/roles/:id', roleController.delete);

router.post('/users', userController.create);
router.get('/users', userController.getAll);
router.get('/users/:id', userController.getById);
router.delete('/users/:id', userController.delete);
router.post('/users/enable', userController.enable);
router.post('/users/disable', userController.disable);
router.get('/roles/:id/users', userController.getUsersByRole);

module.exports = router;
