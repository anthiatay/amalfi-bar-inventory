import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InventoryInput from './components/InventoryInput';
import Checklist from './components/Checklist';
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<InventoryInput />} />
                    <Route path="/checklist" element={<Checklist />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;

