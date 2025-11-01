import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Checklist = () => {
    const navigate = useNavigate();
    const [checklistItems, setChecklistItems] = useState([]);
    const [checkedItems, setCheckedItems] = useState(new Set());

    useEffect(() => {
        const saved = localStorage.getItem('amalfiInventory');
        if (saved) {
            try {
                const inventory = JSON.parse(saved);
                // Filter out items with quantity 0
                const items = Object.entries(inventory)
                    .filter(([_, qty]) => qty > 0)
                    .map(([name, qty]) => ({ name, neededQuantity: qty }));
                setChecklistItems(items);
            } catch (e) {
                console.error('Error loading inventory:', e);
                navigate('/');
            }
        } else {
            navigate('/');
        }
    }, [navigate]);

    const handleCheckboxChange = (itemName) => {
        setCheckedItems(prev => {
            const updated = new Set(prev);
            if (updated.has(itemName)) {
                updated.delete(itemName);
            } else {
                updated.add(itemName);
            }
            return updated;
        });
    };

    const handleReset = () => {
        if (window.confirm('Are you sure you want to reset? This will clear all data.')) {
            localStorage.removeItem('amalfiInventory');
            setCheckedItems(new Set());
            navigate('/');
        }
    };

    const uncheckedItems = checklistItems.filter(item => !checkedItems.has(item.name));

    return (
        <div className="container">
            <div className="header">
                <h1>📋 Stocking Checklist</h1>
                <div className="subtitle">Check off items as you stock them</div>
            </div>

            {checklistItems.length === 0 ? (
                <div className="empty-state">
                    No items to stock. Go back and select items.
                </div>
            ) : (
                <>
                    <div className="category">
                        <h2 className="category-title">✅ Items to Stock</h2>
                        {checklistItems.map(item => (
                            <div
                                key={item.name}
                                className={`checklist-item ${checkedItems.has(item.name) ? 'checked' : ''}`}
                            >
                                <label className="checklist-item-label">
                                    <input
                                        type="checkbox"
                                        checked={checkedItems.has(item.name)}
                                        onChange={() => handleCheckboxChange(item.name)}
                                    />
                                    <span className="checklist-item-name">{item.name}</span>
                                </label>
                                <span className="checklist-item-quantity">
                                    Qty: {item.neededQuantity}
                                </span>
                            </div>
                        ))}
                    </div>

                    {checkedItems.size === checklistItems.length && uncheckedItems.length > 0 && (
                        <div className="out-of-stock-section">
                            <h2 className="out-of-stock-title">⚠️ Out of Stock Items</h2>
                            <p style={{ textAlign: 'center', marginBottom: '15px', color: '#ffcccb' }}>
                                The following items could not be stocked:
                            </p>
                            <div className="out-of-stock-list">
                                {uncheckedItems.map(item => (
                                    <div key={item.name} className="out-of-stock-item">
                                        {item.name} (Needed: {item.neededQuantity})
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="actions">
                        <button className="btn btn-secondary" onClick={() => navigate('/')}>
                            ← Edit Inventory
                        </button>
                        {checkedItems.size === checklistItems.length && uncheckedItems.length > 0 && (
                            <button className="btn btn-secondary" onClick={() => setCheckedItems(new Set())}>
                                Reset Checklist
                            </button>
                        )}
                        <button className="btn btn-reset" onClick={handleReset}>
                            🔄 Reset All
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Checklist;

