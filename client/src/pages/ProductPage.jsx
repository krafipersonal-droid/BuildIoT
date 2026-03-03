import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProductPage = () => {
    const [product, setProduct] = useState({});
    const { id } = useParams();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product', error);
            }
        };

        fetchProduct();
    }, [id]);

    if (!product.name) return <div>Loading...</div>;

    return (
        <div className="product-page">
            <Link to="/" className="back-btn">Go Back</Link>
            <div className="product-details">
                <img src={product.imageUrl} alt={product.name} />
                <div className="product-info-detailed">
                    <h2>{product.name}</h2>
                    <p>Description: {product.description}</p>
                    <p className="price">Price: ${product.price}</p>
                    <p>Status: {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</p>
                    <button className="add-to-cart-btn" disabled={product.countInStock === 0}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
