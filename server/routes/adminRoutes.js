const router = require('express').Router();
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');
const adminController = require('../controllers/adminController');

router.use(authenticate, roleGuard('admin'));

router.get('/users', adminController.listUsers);
router.patch('/users/:id/active', adminController.setUserActive);
router.get('/properties', adminController.listAllProperties);
router.patch('/properties/:id/flag', adminController.flagProperty);
router.get('/stats', adminController.stats);

module.exports = router;
