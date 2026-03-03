import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [salesData, setSalesData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [adminToken, setAdminToken] = useState('supersecretapp'); // Pre-filled for development
    const [file, setFile] = useState(null);
    const [uploadMessage, setUploadMessage] = useState('');

    const fetchSalesData = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('http://localhost:5000/api/orders/sales', {
                headers: { 'x-admin-token': adminToken }
            });
            setSalesData(data);
        } catch (error) {
            console.error('Error fetching sales data:', error);
            alert('Failed to fetch sales data. Ensure your admin token is correct.');
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleBulkUpload = async () => {
        if (!file) {
            alert('Please select a file first.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        try {
            setUploadMessage('Uploading...');
            const { data } = await axios.post('http://localhost:5000/api/products/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'x-admin-token': adminToken
                }
            });
            setUploadMessage(`Success: ${data.message}`);
        } catch (error) {
            console.error('Error uploading file:', error);
            setUploadMessage(error.response?.data?.message || 'Error uploading file.');
        }
    };

    const generatePDFReport = () => {
        if (salesData.length === 0) {
            alert('No sales data loaded. Please fetch securely first.');
            return;
        }

        const doc = new jsPDF();

        // Add Company Name
        doc.setFontSize(22);
        doc.setTextColor(40, 40, 40);
        doc.text('BuildIoT', 14, 22);

        // Add Report Subtitle
        doc.setFontSize(14);
        doc.setTextColor(100, 100, 100);
        doc.text('Sales Report (Last 30 Days)', 14, 30);

        // Add Generation Date Info
        doc.setFontSize(10);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 38);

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

        doc.autoTable({
            head: [tableColumns],
            body: tableRows,
            startY: 45,
            theme: 'grid',
            headStyles: { fillColor: [39, 174, 96] },
            styles: { fontSize: 10, cellPadding: 5 }
        });

        const finalY = doc.lastAutoTable.finalY || 45;
        doc.setFontSize(12);
        doc.setTextColor(40, 40, 40);
        doc.text(`Total Sales: $${totalSalesAmt.toFixed(2)}`, 14, finalY + 10);
        doc.text(`Total Orders: ${salesData.length}`, 14, finalY + 18);

        doc.save('BuildIoT_Sales_Report_30_Days.pdf');
    };

    return (
        <div className="admin-panel dashboard-container">
            <h2>BuildIoT Admin Dashboard</h2>
            <Link to="/" className="back-btn" style={{ marginBottom: '20px' }}>&larr; Return to Storefront</Link>

            <div className="admin-security-section" style={{ background: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ddd' }}>
                <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>Admin Security Token</p>
                <input
                    type="password"
                    value={adminToken}
                    onChange={(e) => setAdminToken(e.target.value)}
                    placeholder="Enter Admin Token"
                    style={{ padding: '10px', width: '100%', maxWidth: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
            </div>

            <div className="dashboard-grid">
                {/* Bulk Upload Widget */}
                <div className="dashboard-card widget">
                    <h3>Bulk Upload Products (.xlsx)</h3>
                    <p>Instantly map an Excel spreadsheet's rows onto the Catalog.</p>
                    <input type="file" accept=".xlsx" onChange={handleFileChange} style={{ marginBottom: '15px' }} />
                    <button onClick={handleBulkUpload} className="primary-btn upload-btn">
                        Bulk Upload
                    </button>
                    {uploadMessage && <p className="status-msg" style={{ marginTop: '10px', fontSize: '0.9rem', color: '#e67e22' }}>{uploadMessage}</p>}
                </div>

                {/* Sales Report Widget */}
                <div className="dashboard-card widget">
                    <h3>Sales (Last 30 Days)</h3>
                    <p>Gather global sales data for the last 30 days and compile to PDF.</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={fetchSalesData} disabled={loading} className="secondary-btn">
                            {loading ? 'Fetching...' : 'Fetch Secured Data'}
                        </button>
                        <button onClick={generatePDFReport} disabled={salesData.length === 0} className="primary-btn report-btn" style={{ marginBottom: 0 }}>
                            Download PDF Report
                        </button>
                    </div>
                </div>
            </div>

            {/* Embedded Table Preview */}
            <div className="sales-preview" style={{ marginTop: '40px' }}>
                <h3>Sales Preview (Last 30 Days)</h3>
                {salesData.length === 0 ? (
                    <p>No sales fetched yet.</p>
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

export default Dashboard;
