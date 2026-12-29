// routes/adminRoutes.js
import express from 'express';
import { addProduct, getAllProducts, deleteProduct, updateProduct, getAllUsers } from '../controllers/adminController.js';
import { getAllOrders } from '../controllers/adminController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.use('/admin', requireAuth, requireAdmin);

router.post('/admin/products', addProduct);
router.get('/admin/products', getAllProducts);
router.delete('/admin/products/:id', deleteProduct);
router.put('/admin/products/:id', updateProduct);
router.get('/admin/users', getAllUsers);
router.get('/admin/orders', getAllOrders);
export default router;
