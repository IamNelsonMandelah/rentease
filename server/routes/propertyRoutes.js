const router = require('express').Router();
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');
const propertyController = require('../controllers/propertyController');

// Public browsing — no auth required
router.get('/', propertyController.listProperties);
router.get('/:id', propertyController.getProperty);

// Landlord-only
router.get('/mine/list', authenticate, roleGuard('landlord'), propertyController.myProperties);
router.post('/', authenticate, roleGuard('landlord'), propertyController.createProperty);
router.put('/:id', authenticate, roleGuard('landlord', 'admin'), propertyController.updateProperty);
router.delete('/:id', authenticate, roleGuard('landlord', 'admin'), propertyController.deleteProperty);

module.exports = router;
