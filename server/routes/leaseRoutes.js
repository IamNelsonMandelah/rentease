const router = require('express').Router();
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');
const leaseController = require('../controllers/leaseController');

router.use(authenticate);

router.post('/', roleGuard('tenant'), leaseController.applyForLease);
router.get('/mine', roleGuard('tenant'), leaseController.myLeases);

router.get('/landlord', roleGuard('landlord'), leaseController.landlordLeases);
router.patch('/:id/approve', roleGuard('landlord'), leaseController.approveLease);
router.patch('/:id/reject', roleGuard('landlord'), leaseController.rejectLease);
router.patch('/:id/end', roleGuard('landlord'), leaseController.endLease);

module.exports = router;
