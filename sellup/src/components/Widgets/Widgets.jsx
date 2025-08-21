import Header from "../Header/Header"
import { useState } from 'react';
import './Widgets.css'

const Widgets = ()=>{

    const [activeTab, setActiveTab] = useState('orders');
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [supplyRequest, setSupplyRequest] = useState({
        product: '',
        quantity: '',
        supplier: '',
        urgency: 'normal'
    });

    // Example product data
    const products = [
        { id: 1, name: 'Smartphone X10', price: 799, stock: 15, reserved: 3 },
        { id: 2, name: 'UltraPro Laptop', price: 1499, stock: 8, reserved: 2 },
        { id: 3, name: 'SoundMax Headphones', price: 199, stock: 25, reserved: 5 },
    ];

    const suppliers = [
        { id: 1, name: 'TechSupply Inc.', deliveryTime: '3-5 days' },
        { id: 2, name: 'GadgetWorld', deliveryTime: '2-4 days' },
        { id: 3, name: 'ElectroImport', deliveryTime: '5-7 days' },
    ];

    const handleProductSelect = (product) => {
        setSelectedProducts(prev => {
        const existing = prev.find(p => p.id === product.id);
        if (existing) {
            return prev.map(p => 
            p.id === product.id ? {...p, quantity: p.quantity + 1} : p
            );
        }
        return [...prev, {...product, quantity: 1}];
        });
    };

    const handleConfirmOrder = () => {
        alert(`Order confirmed for ${selectedProducts.length} items`);
        setSelectedProducts([]);
    };

    const handleSupplyRequest = () => {
        alert(`Request sent to supplier: ${supplyRequest.supplier}`);
        setSupplyRequest({
        product: '',
        quantity: '',
        supplier: '',
        urgency: 'normal'
        });
    };

    return(
                <div className="widgets-container">
                    <div className="widgets-header">
                        <h2>Sales Management</h2>
                        <div className="widgets-tabs">
                        <button 
                            className={`tab-btns ${activeTab === 'orders' ? 'active' : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            Order Confirmation
                        </button>
                        <button 
                            className={`tab-btns ${activeTab === 'supply' ? 'active' : ''}`}
                            onClick={() => setActiveTab('supply')}
                        >
                            Supply Request
                        </button>
                        <button 
                            className={`tab-btns ${activeTab === 'reports' ? 'active' : ''}`}
                            onClick={() => setActiveTab('reports')}
                        >
                            Reports
                        </button>
                        </div>
                    </div>

                    <div className="widgets-content">
                        {activeTab === 'orders' && (
                        <div className="order-widget">
                            <div className="product-list">
                            <h3>Available Products</h3>
                            <div className="product-grid">
                                {products.map(product => (
                                <div 
                                    key={product.id} 
                                    className="product-card"
                                    onClick={() => handleProductSelect(product)}
                                >
                                    <h4>{product.name}</h4>
                                    <p>Price: ${product.price.toLocaleString()}</p>
                                    <p>In stock: {product.stock - product.reserved} pcs</p>
                                    <button className="add-btn">+ Add</button>
                                </div>
                                ))}
                            </div>
                            </div>

                            <div className="order-summary">
                            <h3>Current Order</h3>
                            {selectedProducts.length > 0 ? (
                                <>
                                <div className="selected-products">
                                    {selectedProducts.map(item => (
                                    <div key={item.id} className="order-item">
                                        <span>{item.name} × {item.quantity}</span>
                                        <span>${(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                    ))}
                                </div>
                                <div className="order-total">
                                    Total: ${selectedProducts.reduce((sum, item) => sum + item.price * item.quantity, 0).toLocaleString()}
                                </div>
                                <button 
                                    className="confirm-btn"
                                    onClick={handleConfirmOrder}
                                >
                                    Confirm Order
                                </button>
                                </>
                            ) : (
                                <p className="empty-order">Select products for order</p>
                            )}
                            </div>
                        </div>
                        )}

                        {activeTab === 'supply' && (
                        <div className="supply-widget">
                            <h3>Supply Request</h3>
                            <div className="supply-form">
                            <div className="form-group">
                                <label>Product</label>
                                <select
                                className="InputData"
                                value={supplyRequest.product}
                                onChange={(e) => setSupplyRequest({...supplyRequest, product: e.target.value})}
                                >
                                <option value="">Select product</option>
                                {products.map(product => (
                                    <option key={product.id} value={product.name}>
                                    {product.name} (stock: {product.stock})
                                    </option>
                                ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Quantity</label>
                                <input
                                type="number"
                                className="InputData"
                                value={supplyRequest.quantity}
                                onChange={(e) => setSupplyRequest({...supplyRequest, quantity: e.target.value})}
                                placeholder="Enter quantity"
                                />
                            </div>

                            <div className="form-group">
                                <label>Supplier</label>
                                <select
                                className="InputData"
                                value={supplyRequest.supplier}
                                onChange={(e) => setSupplyRequest({...supplyRequest, supplier: e.target.value})}
                                >
                                <option value="">Select supplier</option>
                                {suppliers.map(supplier => (
                                    <option key={supplier.id} value={supplier.name}>
                                    {supplier.name} ({supplier.deliveryTime})
                                    </option>
                                ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Urgency</label>
                                <div className="urgency-options">
                                {['low', 'normal', 'high'].map(level => (
                                    <label key={level}>
                                    <input
                                        type="radio"
                                        name="urgency"
                                        checked={supplyRequest.urgency === level}
                                        onChange={() => setSupplyRequest({...supplyRequest, urgency: level})}
                                    />
                                    {level === 'low' ? 'Low' : level === 'normal' ? 'Normal' : 'High'}
                                    </label>
                                ))}
                                </div>
                            </div>

                            <button 
                                className="request-btn"
                                onClick={handleSupplyRequest}
                                disabled={!supplyRequest.product || !supplyRequest.quantity || !supplyRequest.supplier}
                            >
                                Send Request
                            </button>
                            </div>
                        </div>
                        )}

                        {activeTab === 'reports' && (
                        <div className="reports-widget">
                            <h3>Report Generation</h3>
                            <div className="report-options">
                            <div className="report-card">
                                <h4>Sales Report</h4>
                                <p>Sales analysis for selected period</p>
                                <button className="generate-btn">Generate</button>
                            </div>
                            <div className="report-card">
                                <h4>Inventory Report</h4>
                                <p>Current stock levels</p>
                                <button className="generate-btn">Generate</button>
                            </div>
                            <div className="report-card">
                                <h4>Supplier Reports</h4>
                                <p>Supplier request history</p>
                                <button className="generate-btn">Generate</button>
                            </div>
                            </div>
                        </div>
                        )}
                    </div>
                    </div>
    )
}

export default Widgets