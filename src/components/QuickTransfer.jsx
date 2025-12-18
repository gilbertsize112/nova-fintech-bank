import { useState } from 'react';

export default function QuickTransfer({ onTransfer }) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = () => {
    if (!recipient || !amount) return alert("Please fill in all fields");
    onTransfer(recipient, amount); // Send data back to App.jsx
    setRecipient(''); // Reset fields
    setAmount('');
  };

  return (
    <section>
      <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Quick Transfer</h3>
      <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Recipient Name" 
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white', outline: 'none' }} 
        />
        <input 
          type="number" 
          placeholder="Amount ($)" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white', outline: 'none' }} 
        />
        <button 
          onClick={handleSubmit}
          style={{ background: '#38bdf8', color: '#0f172a', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 800, cursor: 'pointer' }}
        >
          Send Money
        </button>
      </div>
    </section>
  );
}