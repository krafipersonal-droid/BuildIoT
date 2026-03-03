import express from 'express';
import multer from 'multer';
import { getProducts, getProductById, uploadProductsFromExcel } from '../controllers/productController.js';

const router = express.Router();

// Configure multer to store uploaded files in memory
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', getProducts);
// Note: /upload must be before /:id so it doesn't get treated as an ID
router.post('/upload', upload.single('file'), uploadProductsFromExcel);
router.get('/:id', getProductById);

export default router;
