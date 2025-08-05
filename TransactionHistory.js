import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function TransactionHistory({ userId }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await axios.get(`http://localhost:5000/transactions/${userId}`);
      setTransactions(res.data);
    };
    fetchHistory();
  }, [userId]);

  return (
    <div>
      <h2>Transaction History</h2>
      <ul>
        {transactions.map(tx => (
          <li key={tx._id}>{tx.type.toUpperCase()} - {tx.amount} coins on {new Date(tx.date).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}
