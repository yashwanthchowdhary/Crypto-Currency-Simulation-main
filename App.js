import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import MineCoin from './components/MineCoin';
import BuyCoin from './components/BuyCoin';
import TransactionHistory from './components/TransactionHistory';

function App() {
  return (
    <Router>
      <Routes>
        {/* 🟢 This line fixes your blank page issue */}
        <Route path="/" element={<Login />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mine" element={<MineCoin />} />
        <Route path="/buy" element={<BuyCoin />} />
        <Route path="/history" element={<TransactionHistory />} />
      </Routes>
    </Router>
  );
}

export default App;
