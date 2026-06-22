const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check if token is present in the header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract token from authorization header
      token = req.headers.authorization.split(' ')[1];

      // Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'd7a446cc1cdcab742b5f22c86f23862dcf90125cafd33fa54d561a6872c45d7'); // Replace with the secret key as needed

      // Attach the user to the request (assuming `decoded.userId` is the correct property)
      req.user = await User.findById(decoded.userId).select('-password');
      
      // Log user information for debugging
      console.log('Logged in user:', req.user);

      // Proceed to the next middleware
      next();
    } catch (error) {
      console.error('Token verification failed:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    // Respond with an error if no token is found in the request
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = protect;
