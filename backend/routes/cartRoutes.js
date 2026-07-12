const express = require('express');
const router = express.Router();
const {protectAuth} = require('../middleware/auth')
const { getCart, addToCart, removeFromCart } = require('../controllers/cartController');
router.get('/', protectAuth, getCart);
router.post('/add', protectAuth, addToCart);
router.delete('/remove', protectAuth, removeFromCart);
module.exports = router;