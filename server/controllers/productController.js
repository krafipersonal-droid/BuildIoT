import Product from '../models/Product.js';
import xlsx from 'xlsx';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
// @desc    Upload products from Excel file
// @route   POST /api/products/upload
// @access  Public
export const uploadProductsFromExcel = async (req, res) => {
    try {
        if (!req.files || !req.files.file) {
            return res.status(400).json({ message: 'No Excel file uploaded' });
        }

        // Read the uploaded file buffer from express-fileupload
        const excelFile = req.files.file;
        const workbook = xlsx.read(excelFile.data, { type: 'buffer' });

        // Choose the first sheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];

        // Convert to JSON
        const data = xlsx.utils.sheet_to_json(worksheet);

        // Map the excel sheet columns strictly based on structured guidelines
        const newProductsItems = data.map((item) => ({
            name: item['Part Name'] || item.name || item.Name || 'Unnamed Product',
            price: Number(item['Price'] || item.price) || 0,
            description: item['Description'] || item.description || `A new product: ${item['Part Name'] || item.name}`,
            countInStock: Number(item['Stock Quantity'] || item['Quantity'] || item.countInStock) || 0,
            imageUrl: item['Image URL'] || item.imageUrl || 'https://via.placeholder.com/300',
        }));

        if (newProductsItems.length === 0) {
            return res.status(400).json({ message: 'No valid data found in the Excel file' });
        }

        // Save them all at once using Mongoose insertMany
        const createdProducts = await Product.insertMany(newProductsItems);

        res.status(201).json({
            message: `${createdProducts.length} items successfully imported from Excel!`,
            products: createdProducts,
        });
    } catch (error) {
        console.error('File upload error:', error);
        res.status(500).json({ message: 'Server Error during file upload processing' });
    }
};
