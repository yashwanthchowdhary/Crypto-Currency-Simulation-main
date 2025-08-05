import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const userId = localStorage.getItem('userId');

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Welcome to your Dashboard</h2>
      <p>User ID: {userId}</p>
      <nav style={{ marginTop: '1rem' }}>
        <Link to="/mine">🔨 Mine Coins</Link><br />
        <Link to="/buy">💸 Buy Coins</Link><br />
        <Link to="/history">📜 Transaction History</Link>
      </nav>
    </div>
  );
}
