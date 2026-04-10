const mongoose = require('mongoose');

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);

// Payment schema for simulated card payments
const paymentSchema = new mongoose.Schema({
  amount: { type: Number, required: true },
  note: { type: String },
  cardNumber: { type: String, required: true }, // masked like **** **** **** 1111
  cardholderName: { type: String, required: true },
  paytmId: { type: String, default: 'paytm.8445569071' },
  status: { type: String, default: 'completed' },
  createdAt: { type: Date, default: Date.now }
});

const Payment = mongoose.model('Payment', paymentSchema);

async function saveMessage({ name, email, message }) {
  const newMessage = new Message({ name, email, message });
  return await newMessage.save();
}

async function savePayment({ amount, note, cardNumber, cardholderName }) {
  const newPayment = new Payment({ 
    amount, 
    note, 
    cardNumber, 
    cardholderName 
  });
  return await newPayment.save();
}

module.exports = {
  saveMessage,
  savePayment
};

