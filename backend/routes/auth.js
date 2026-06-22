const express = require('express');
const { register, loginUser,updateConsumerDetails, getConsumerDetails, updatePassword } = require('../controllers/authController');
const router = express.Router();

router.post('/register', register);
router.post('/login', loginUser);
router.put('/update', updateConsumerDetails);
router.get('/consumers/:consumerId', getConsumerDetails);
router.put('/consumers/:consumerId/update-password', updatePassword);
module.exports = router;
