import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [bills, setBills] = useState([]);
  const [newBill, setNewBill] = useState({
    customerName: '',
    meterNumber: '',
    unitsConsumed: '',
    amount: ''
  });

  useEffect(() => {
    getBills();
  }, []);

  const getBills = async () => {
    const res = await axios.get('http://localhost:3000/api/ebbill');
    setBills(res.data);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBill({ ...newBill, [name]: value });
  };

  const addBill = async (e) => {
    e.preventDefault();
    const { customerName, meterNumber, unitsConsumed, amount } = newBill;
    if (!customerName || !meterNumber || unitsConsumed <= 0 || amount <= 0) {
      alert('Please fill in all fields properly.');
      return;
    }
    await axios.post('http://localhost:3000/api/ebbill', newBill);
    setNewBill({ customerName: '', meterNumber: '', unitsConsumed: '', amount: '' });
    getBills();
  };

  const updateBill = async (bill) => {
    await axios.put(`http://localhost:3000/api/ebbill/${bill._id}`, bill);
    alert('Bill updated successfully!');
    getBills();
  };

  const deleteBill = async (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      await axios.delete(`http://localhost:3000/api/ebbill/${id}`);
      alert('Bill deleted successfully!');
      getBills();
    }
  };

  const handleEditChange = (e, id) => {
    const { name, value } = e.target;
    setBills(
      bills.map((bill) =>
        bill._id === id ? { ...bill, [name]: value } : bill
      )
    );
  };

  return (
    <div className="App">
      <h2>Electricity Bill Manager</h2>

      <form onSubmit={addBill} className="form">
        <input name="customerName" value={newBill.customerName} onChange={handleInputChange} placeholder="Customer Name" required />
        <input name="meterNumber" value={newBill.meterNumber} onChange={handleInputChange} placeholder="Meter Number" required />
        <input name="unitsConsumed" value={newBill.unitsConsumed} onChange={handleInputChange} type="number" placeholder="Units" required />
        <input name="amount" value={newBill.amount} onChange={handleInputChange} type="number" placeholder="Amount" required />
        <button type="submit">Add</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Meter No.</th>
            <th>Units</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <tr key={bill._id}>
              <td>
                <input name="customerName" value={bill.customerName} onChange={(e) => handleEditChange(e, bill._id)} />
              </td>
              <td>
                <input name="meterNumber" value={bill.meterNumber} onChange={(e) => handleEditChange(e, bill._id)} />
              </td>
              <td>
                <input name="unitsConsumed" type="number" value={bill.unitsConsumed} onChange={(e) => handleEditChange(e, bill._id)} />
              </td>
              <td>
                <input name="amount" type="number" value={bill.amount} onChange={(e) => handleEditChange(e, bill._id)} />
              </td>
              <td>
                <button onClick={() => updateBill(bill)}>Update</button>
                <button onClick={() => deleteBill(bill._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
