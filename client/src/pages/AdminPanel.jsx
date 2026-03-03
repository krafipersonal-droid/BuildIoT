import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Link } from 'react-router-dom';

const AdminPanel = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchSalesData();
    }, []);

    const fetchSalesData = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('http://localhost:5000/api/orders/sales');
            setSalesData(data);
        } catch (error) {
            console.error('Error fetching sales data:', error);
        } finally {
            setLoading(false);
        }
    };

    const generatePDFReport = () => {
        const doc = new jsPDF();

        // Add Report Title
        doc.text('Monthly Sales Report', 14, 20);

        if (salesData.length === 0) {
            doc.text('No sales data available for this month.', 14, 30);
            doc.save('Monthly_Sales_Report.pdf');
            return;
        }

        const tableColumns = ['Order Number', 'Customer Name', 'Total Amount', 'Status', 'Date'];

        let totalSalesAmt = 0;

        const tableRows = salesData.map(order => {
            totalSalesAmt += order.totalAmount;
            return [
                order.orderNumber,
                order.customerName,
                `$${order.totalAmount.toFixed(2)}`,
                order.status,
                new Date(order.createdAt).toLocaleDateString()
            ];
        });

        // Generate AutoTable
        doc.autoTable({
            head: [tableColumns],
            body: tableRows,
            startY: 30,
        });

        const finalY = doc.lastAutoTable.finalY || 30;

        // Output Total amounts below the table
        doc.text(`Total Sales: $${totalSalesAmt.toFixed(2)}`, 14, finalY + 10);
        doc.text(`Total Orders: ${salesData.length}`, 14, finalY + 20);

        // Prompt user to save the PDF
        doc.save('Monthly_Sales_Report.pdf');
    };

    return (
        <div className="admin-panel">
            <h2>Admin Panel</h2>
            <Link to="/" className="back-btn" style={{ marginBottom: '20px' }}>Go Home</Link>

            <div className="admin-actions">
                <button
                    onClick={generatePDFReport}
                    disabled={loading}
                    className="report-btn"
                >
                    {loading ? 'Loading Data...' : 'Generate Monthly Sales PDF Report'}
                </button>
            </div>

            <div className="sales-preview">
                <h3>Sales Preview (Current Month)</h3>
                {loading ? (
                    <p>Loading...</p>
                ) : salesData.length === 0 ? (
                    <p>No sales this month.</p>
                ) : (
                    <table className="sales-table">
                        <thead>
                            <tr>
                                <th>Order #</th>
                                <th>Customer Name</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {salesData.map(order => (
                                <tr key={order._id}>
                                    <td>{order.orderNumber}</td>
                                    <td>{order.customerName}</td>
                                    <td>${order.totalAmount.toFixed(2)}</td>
                                    <td>{order.status}</td>
                                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;
