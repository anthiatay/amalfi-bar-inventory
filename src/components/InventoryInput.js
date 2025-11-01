import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const InventoryInput = () => {
    const navigate = useNavigate();

    const inventoryData = {
        redWine: [
            'San Vincente', 'Melini', 'Sassoregale', 'Oregon Trails', 'Talbott Kali Hart',
            'Franciscan', 'Parducci', 'Corte alla Flora', 'Leviathan', 'Orin Swift',
            'Chakras', 'Nebbiolo', 'Primativo', 'Pertinance', 'Baby Amarone',
            'Brancia Tre', 'Ruffino Modus'
        ],
        whiteWine: [
            'Luna Nuda', 'Stoneleigh', 'Faulas', 'Decoy', 'Ferrari Chardonnay',
            'Daou', 'Mionetto', 'Lovo Rose', 'Moscato', 'Ferrari Champagne'
        ],
        beer: [
            'Menabrea Italian Lager', 'Tropicalia', 'Classic City', 'Dales',
            'Miller Lite', 'Bud Light', 'Stella'
        ],
        liquor: [
            'Deep Eddy', 'Deep Eddy Lemon', 'Ketle One', 'Hangan', 'Big Five Rum',
            'Campo Bravo Tequila', 'Fords Gin', 'Malfy Gin', 'Malfy Gin Lemon',
            'Four Roses Bourbon', 'Eagle Rare 10 Yr', 'Pendleton', 'Bushmills',
            'Macallan 12 Yr', 'Macallan 15 Yr', 'Campari', 'Aperol', 'Limoncello',
            'Kahlua', 'Baileys', 'Makers Mark'
        ],
        cocktailBatch: [
            'Amalfi Frose', 'Espresso Batch'
        ]
    };

    const [inventory, setInventory] = useState(() => {
        const saved = localStorage.getItem('amalfiInventory');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return initializeInventory();
            }
        }
        return initializeInventory();
    });

    function initializeInventory() {
        const state = {};
        Object.keys(inventoryData).forEach(category => {
            inventoryData[category].forEach(item => {
                state[item] = 0;
            });
        });
        return state;
    }

    const getMaxQuantity = (item) => {
        if (inventoryData.redWine.includes(item) || inventoryData.whiteWine.includes(item)) {
            return 5;
        }
        if (inventoryData.beer.includes(item)) {
            return 12;
        }
        return 1;
    };

    const updateQuantity = (item, quantity) => {
        setInventory(prev => {
            const updated = { ...prev, [item]: quantity };
            localStorage.setItem('amalfiInventory', JSON.stringify(updated));
            return updated;
        });
    };

    const handleSubmit = () => {
        // Check if any item has quantity > 0
        const hasItems = Object.values(inventory).some(qty => qty > 0);
        if (hasItems) {
            navigate('/checklist');
        } else {
            alert('Please select at least one item to stock');
        }
    };

    const renderCategory = (categoryKey, categoryName, emoji) => {
        return (
            <div className="category">
                <h2 className="category-title">
                    {emoji} {categoryName}
                </h2>
                <div className="items-grid">
                    {inventoryData[categoryKey].map(item => {
                        const maxQty = getMaxQuantity(item);
                        return (
                            <div key={item} className="inventory-item">
                                <div className="item-name">{item}</div>
                                <div className="quantity-selector">
                                    {Array.from({ length: maxQty + 1 }, (_, i) => (
                                        <button
                                            key={i}
                                            className={`quantity-btn ${inventory[item] === i ? 'active' : ''}`}
                                            onClick={() => updateQuantity(item, i)}
                                        >
                                            {i}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className="container">
            <div className="header">
                <h1>🍷 Amalfi Cucina + Mercato</h1>
                <div className="subtitle">🍺 Bar Inventory Tracker</div>
                <div style={{ fontSize: '0.85rem', color: '#b8860b', marginTop: '8px', fontStyle: 'italic' }}>
                    [created by anthia]
                </div>
            </div>

            <p style={{ textAlign: 'center', marginBottom: '30px', fontSize: '1.1rem', color: '#d4af37' }}>
                Select the quantity needed for each item below
            </p>

            {renderCategory('redWine', 'Red Wine', '🍷')}
            {renderCategory('whiteWine', 'White Wine', '🥂')}
            {renderCategory('beer', 'Beer & Seltzers', '🍺')}
            {renderCategory('liquor', 'Liquor', '🥃')}
            {renderCategory('cocktailBatch', 'Cocktail Batches', '🍹')}

            <div className="actions">
                <button className="btn btn-primary" onClick={handleSubmit}>
                    Submit & Go to Checklist →
                </button>
            </div>
        </div>
    );
};

export default InventoryInput;

