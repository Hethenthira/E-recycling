const Product = require('../models/Product');
const mongoose = require('mongoose');
const ObjectId = mongoose.Types.ObjectId;


// Add a new product
const addProduct = async (req, res) => {
  console.log('Request received:', req.body);
  try {
    const { productName, quantity, price, location, mobileNumber, producerId, category } = req.body; // Include category

    // Check if the producerId and category are present
    if (!producerId) {
      return res.status(400).json({ message: 'Producer ID is required' });
    }
    
    if (!category) {
      return res.status(400).json({ message: 'Category is required' });
    }

    // Parse location if it's provided and ensure valid format
    let locationData = null;
    if (location) {
      try {
        locationData = JSON.parse(location);
      } catch (error) {
        return res.status(400).json({ message: 'Invalid location format' });
      }
    }

    const newProduct = new Product({
      productName,
      quantity,
      price,
      mobileNumber,
      producerId,
      category, // Save the category
      image: req.file ? req.file.path : '',
      location: locationData,
    });

    await newProduct.save();
    res.status(201).json({ message: 'Product added successfully', product: newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ message: 'Failed to add product', error: error.message });
  }
};


// Get products by a specific producer
// Get products by producer with optional category filter
const getProductsByProducer = async (req, res) => {
  const producerId = req.params.producerId;
  const { category } = req.query; // Get category from query params

  try {
    let filter = { producerId };
    if (category && category !== 'all') {
      filter.category = category;
    }

    const products = await Product.find(filter);

    if (products.length === 0) {
      return res.status(404).json({ message: 'No products found for this producer' });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// Get all products (removed category filter)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).exec();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching all products:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get product by ID
const getProductById = async (req, res) => {
  try {
    const productId = req.params.id; 
    
    if (!ObjectId.isValid(productId)) {
      return res.status(400).json({ message: 'Invalid product ID format' });
    }

    const product = await Product.findById(new ObjectId(productId));
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(product);
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Update a product
const updateProduct = async (req, res) => {
  const { id, producerId } = req.params;
  const { productName, quantity, price } = req.body;

  try {
    const product = await Product.findOne({ _id: id, producerId });

    if (!product) {
      return res.status(404).json({ message: 'Product not found or permission denied' });
    }

    // Update fields
    product.productName = productName || product.productName;
    product.quantity = quantity || product.quantity;
    product.price = price || product.price;

    await product.save();
    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
};

// Delete a product
const deleteProduct = async (req, res) => {
  const { id, producerId } = req.params;

  try {
    const product = await Product.findOne({ _id: id, producerId });

    if (!product) {
      return res.status(404).json({ message: 'Product not found or permission denied' });
    }

    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};

module.exports = {
  addProduct,
  getAllProducts,
  getProductsByProducer,
  deleteProduct,
  updateProduct,
  getProductById,
};
