const express = require('express');
const router = express.Router();


const{getAllProducts,
                 getMyProducts,
                 getMyProductById,
                 addProduct,
                 updateProduct,
                 deleteProduct,
                 toggleLikeProduct,
                 getWishlistProducts
                 
                 
}   = require('../controllers/productController')

const {protectAuth} = require('../middleware/auth');
router.get('/',getAllProducts);
router.get('/my',protectAuth,getMyProducts);
router.get('/wishlist',protectAuth,getWishlistProducts);
router.get('/:id',protectAuth,getMyProductById);
router.post('/',protectAuth,addProduct);
router.patch('/:id',protectAuth,updateProduct);
router.delete('/:id',protectAuth,deleteProduct);
router.post('/:id/like',protectAuth,toggleLikeProduct);

module.exports=router;
