import mongoose from 'mongoose';

const eeeComponentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
        },
        stockCount: {
            type: Number,
            required: true,
            default: 0,
        },
        price: {
            type: Number,
            required: true,
            default: 0.0,
        },
        datasheetUrl: {
            type: String,
            required: false,
        },
    },
    {
        timestamps: true,
    }
);

const EEEComponent = mongoose.model('EEEComponent', eeeComponentSchema);

export default EEEComponent;
