import express from 'express';
import { getProducts, getProductById, uploadProductsFromExcel } from '../controllers/productController.js';
import { protectAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', getProducts);
// Note: /upload must be before /:id so it doesn't get treated as an ID
router.post('/upload', protectAdmin, uploadProductsFromExcel);
router.get('/:id', getProductById);

export default router;
