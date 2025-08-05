const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET;

// ✅ Signup Route (already good)
router.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });

    res.json({ success: true, user });
  } catch (err) {
  console.error('🔥 Signup error FULL:', err); // ⬅️ Show full error
  res.status(500).json({ error: 'Signup failed - server error' });
  }
});

// ✅ FIXED Login Route
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    console.log("🔑 Login request received:", username);

    const user = await User.findOne({ username });
    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ Invalid credentials");
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET || "defaultsecret", { expiresIn: '1d' });

    console.log("✅ Login successful for:", username);

    res.json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        balance: user.balance || 0,
      },
    });
  } catch (err) {
    console.error("🔥 Login server error:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
