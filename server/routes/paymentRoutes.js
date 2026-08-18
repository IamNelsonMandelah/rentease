const router = require('express').Router();
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');
const paymentController = require('../controllers/paymentController');

router.use(authenticate);

router.post('/', roleGuard('tenant'), paymentController.makePayment);
router.get('/mine', roleGuard('tenant'), paymentController.myPayments);
router.get('/landlord', roleGuard('landlord'), paymentController.landlordPayments);

module.exports = router;
