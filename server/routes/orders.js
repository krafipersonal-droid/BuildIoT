import express from 'express';
import { getSalesData } from '../controllers/orderController.js';
import { protectAdmin } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/sales', protectAdmin, getSalesData);

export default router;
