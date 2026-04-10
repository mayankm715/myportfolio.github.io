const express = require('express');
const path = require('path');
const cors = require('cors');
const { saveMessage, savePayment } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    await saveMessage({ name, email, message });
    return res.json({ success: true, message: 'Message saved successfully.' });
  } catch (error) {
    console.error('Contact save error:', error);
    return res.status(500).json({ success: false, message: 'Unable to save message.' });
  }
});

app.get('/api/messages', async (req, res) => {
  res.status(200).json({ message: 'Contact endpoint is available.' });
});

// Process simulated card payment
app.post('/api/process-card-payment', async (req, res) => {
  const { amount, note, cardNumber, cardholderName } = req.body;

  if (!amount || !cardNumber || !cardholderName) {
    return res.status(400).json({ success: false, message: 'Amount, card number and name required.' });
  }

  try {
    await savePayment({ amount, note, cardNumber, cardholderName });
    console.log(`Payment saved: ₹${amount} from ${cardholderName} (${cardNumber})`);
    res.json({ success: true, message: 'Payment processed successfully via Paytm!' });
  } catch (error) {
    console.error('Payment save error:', error);
    res.status(500).json({ success: false, message: 'Payment processing failed.' });
  }
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, message: 'Server error occurred.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
