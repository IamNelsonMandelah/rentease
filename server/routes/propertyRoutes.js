const router = require('express').Router();
const authenticate = require('../middleware/auth');
const roleGuard = require('../middleware/roleGuard');
const propertyController = require('../controllers/propertyController');

router.get('/', propertyController.listProperties);
router.get('/:id', propertyController.getProperty);

router.get('/mine/list', authenticate, roleGuard('landlord'), propertyController.myProperties);
router.post('/', authenticate, roleGuard('landlord'), propertyController.createProperty);
router.put('/:id', authenticate, roleGuard('landlord', 'admin'), propertyController.updateProperty);
router.delete('/:id', authenticate, roleGuard('landlord', 'admin'), propertyController.deleteProperty);

module.exports = router;
