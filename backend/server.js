const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/ebbillDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const ebbillSchema = new mongoose.Schema({
  customerName: String,
  meterNumber: String,
  unitsConsumed: Number,
  amount: Number
});

const Ebbill = mongoose.model('Ebbill', ebbillSchema);

// Create
app.post('/api/ebbill', async (req, res) => {
  try {
    const bill = new Ebbill(req.body);
    await bill.save();
    res.status(201).send(bill);
  } catch (err) {
    res.status(400).send(err);
  }
});

// Read
app.get('/api/ebbill', async (req, res) => {
  try {
    const bills = await Ebbill.find();
    res.send(bills);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Update
app.put('/api/ebbill/:id', async (req, res) => {
  try {
    const bill = await Ebbill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send(bill);
  } catch (err) {
    res.status(400).send(err);
  }
});

// Delete
app.delete('/api/ebbill/:id', async (req, res) => {
  try {
    await Ebbill.findByIdAndDelete(req.params.id);
    res.send({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
