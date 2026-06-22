const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const protect = require('../middleware/authenticateToken');
const upload = require('../middleware/multer');

// Get products by a specific producer
router.get('/producer/:producerId', productController.getProductsByProducer);

// Get all products (no category filter needed)
router.get('/', productController.getAllProducts);

// Add a new product with image upload
router.post('/', upload.single('image'), productController.addProduct);

// Get a product by ID
router.get('/:id', productController.getProductById);

// Update a product by ID and producer
router.put('/:id/:producerId', productController.updateProduct);

// Delete a product by ID and producer
router.delete('/:id/:producerId', productController.deleteProduct);

module.exports = router;
