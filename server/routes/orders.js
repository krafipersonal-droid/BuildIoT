import express from 'express';
import { getSalesData } from '../controllers/orderController.js';

const router = express.Router();

router.get('/sales', getSalesData);

export default router;
