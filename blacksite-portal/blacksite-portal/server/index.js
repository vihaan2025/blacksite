const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();

app.use(cors());
app.use(express.json());

const SECRET = 'blacksite_secret';
const users = [];

app.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    email,
    password: hashedPassword
  });

  res.json({
    success: true,
    message: 'Agent Registered'
  });
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Agent Not Found'
    });
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(401).json({
      success: false,
      message: 'Invalid Credentials'
    });
  }

  const token = jwt.sign({ email }, SECRET, {
    expiresIn: '1h'
  });

  res.json({
    success: true,
    token
  });
});

app.listen(5000, () => {
  console.log('BLACKSITE SERVER ACTIVE ON PORT 5000');
});
