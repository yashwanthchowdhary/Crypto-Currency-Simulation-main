// backend/routes/walletRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Mine coins
router.post('/mine', async (req, res) => {
  const { userId, amount } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const coinsToAdd = parseInt(amount) || 1;
    user.balance = (user.balance || 0) + coinsToAdd;
    await user.save();

    res.json({ message: "Mined successfully", balance: user.balance }); // ✅ CORRECT
  } catch (err) {
    console.error("Mining error:", err);
    res.status(500).json({ error: "Mining failed" }); // ✅ CORRECT
  }
});

// Buy coins
router.post('/buy', async (req, res) => {
  const { userId, amount } = req.body;
  try {
    const user = await User.findById(userId);
    user.balance = (user.balance || 0) + amount;
    await user.save();
    await Transaction.create({ userId, type: 'buy', amount });
    res.json({ success: true, balance: user.balance });
  } catch (err) {
    res.status(500).json({ error: 'Buying failed' });
  }
});

// Get balance
router.get('/balance/:userId', async (req, res) => {
  const user = await User.findById(req.params.userId);
  res.json({ balance: user.balance || 0 });
});

module.exports = router;
