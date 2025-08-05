import React, { useState } from 'react';
import axios from 'axios';

export default function MineCoin({ userId }) {
  const [amount, setAmount] = useState('');

  const handleMine = async () => {
    const res = await axios.post('http://localhost:5000/api/wallet/mine', { userId, amount: parseInt(amount) });
    alert("Mined successfully! New Balance: " + res.data.balance);
  };

  return (
    <div>
      <h2>Mine Coins</h2>
      <input type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <button onClick={handleMine}>Mine</button>
    </div>
  );
}