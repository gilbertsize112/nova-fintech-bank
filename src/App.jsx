import { useState } from 'react';
import Sidebar from './components/Sidebar'; 
import TransactionList from './components/TransactionList'; 
import Settings from './components/Settings'; // Added Import

function App() {
  const [balance, setBalance] = useState(5000.75);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Dashboard'); 
  
  // MODAL STATES
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addAmount, setAddAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'btc', 'bank'

  const [savings] = useState([
    { id: 1, title: 'New MacBook Pro', target: 2500, current: 1850, color: '#38bdf8' },
    { id: 2, title: 'Summer Vacation', target: 5000, current: 1200, color: '#4ade80' }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, name: 'Netflix Premium', amount: -15.99, date: 'Dec 15', icon: '🎬' },
    { id: 2, name: 'Apple Store', amount: -1200.0, date: 'Dec 14', icon: '💻' },
    { id: 3, name: 'Salary Deposit', amount: 4500.0, date: 'Dec 12', icon: '💰' },
    { id: 4, name: 'Starbucks', amount: -8.5, date: 'Dec 10', icon: '☕' },
  ]);

  const filteredTransactions = transactions.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTransfer = (recipient, amount) => {
    const numAmount = parseFloat(amount);
    if (numAmount > balance) return alert("Insufficient funds!");
    
    setBalance(prev => prev - numAmount);
    setTransactions(prev => [
      { id: Date.now(), name: `To ${recipient}`, amount: -numAmount, date: 'Today', icon: '💸' },
      ...prev
    ]);
  };

  const handleAddFunds = () => {
    const amount = parseFloat(addAmount);
    if (isNaN(amount) || amount <= 0) return alert("Please enter a valid amount");

    setBalance(prev => prev + amount);
    setTransactions(prev => [
      { id: Date.now(), name: `Deposit (${paymentMethod.toUpperCase()})`, amount: amount, date: 'Today', icon: '🏦' },
      ...prev
    ]);
    
    setIsModalOpen(false);
    setAddAmount('');
  };

  return (
    <div style={{ display: 'flex', backgroundColor: 'transparent', minHeight: '100vh', width: '100%', color: '#f8fafc', fontFamily: '"Inter", sans-serif' }}>
      
      <Sidebar 
        balance={balance} 
        onAddFunds={() => setIsModalOpen(true)} 
        activeTab={activeTab}
        setActiveTab={setActiveTab} 
      />

      <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <Header userName="HP USER" searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* --- DASHBOARD VIEW --- */}
        {activeTab === 'Dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div style={{ width: '100%', maxWidth: '280px', height: '170px', background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', borderRadius: '24px', padding: '22px', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: '40px', height: '28px', background: 'linear-gradient(135deg, #fde047, #ca8a04)', borderRadius: '6px' }}></div>
                  <h3 style={{ margin: 0, fontStyle: 'italic', opacity: 0.8, fontSize: '18px' }}>VISA</h3>
                </div>
                <p style={{ fontSize: '18px', letterSpacing: '2px', fontFamily: 'monospace', margin: '10px 0' }}>**** **** **** 4290</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div><p style={{ margin: 0, fontSize: '8px', opacity: 0.5 }}>CARD HOLDER</p><p style={{ margin: 0, fontSize: '12px', fontWeight: 600 }}>HP USER</p></div>
                  <div style={{ display: 'flex' }}><div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#ef4444', marginRight: '-8px' }}></div><div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#fbbf24', opacity: 0.8 }}></div></div>
                </div>
              </div>
              <QuickTransfer onTransfer={handleTransfer} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              <div style={{ backdropFilter: 'blur(8px)', borderRadius: '24px' }}>
                  <TransactionList transactions={filteredTransactions.slice(0, 4)} />
              </div>

              <section style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)', padding: '25px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '18px' }}>Savings Goals</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {savings.map(goal => (
                    <div key={goal.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px' }}>
                        <span style={{ fontWeight: 600 }}>{goal.title}</span>
                        <span style={{ opacity: 0.6 }}>${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</span>
                      </div>
                      <div style={{ width: '100%', height: '6px', background: '#0f172a', borderRadius: '10px', overflow: 'hidden' }}>
                        <div style={{ width: `${(goal.current / goal.target) * 100}%`, height: '100%', background: goal.color, borderRadius: '10px' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* --- TRANSACTIONS VIEW --- */}
        {activeTab === 'Transactions' && (
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '20px' }}>All Transactions</h2>
            <TransactionList transactions={filteredTransactions} />
          </div>
        )}

        {/* --- SETTINGS VIEW (Integrated Here) --- */}
        {activeTab === 'Settings' && (
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '30px' }}>Account Settings</h2>
            <Settings />
          </div>
        )}
      </main>

      {/* --- ADD FUNDS MODAL --- */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
        }}>
          <div style={{
            backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)',
            padding: '35px', borderRadius: '32px', width: '420px', textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <h2 style={{ margin: '0 0 5px 0' }}>Add Funds</h2>
            <p style={{ fontSize: '14px', opacity: 0.5, marginBottom: '25px' }}>Choose your preferred deposit method</p>

            <div style={{ display: 'flex', background: '#0f172a', padding: '6px', borderRadius: '16px', marginBottom: '25px', gap: '5px' }}>
                {['card', 'btc', 'bank'].map((m) => (
                    <button 
                        key={m}
                        onClick={() => setPaymentMethod(m)}
                        style={{
                            flex: 1, padding: '10px', border: 'none', borderRadius: '12px', cursor: 'pointer',
                            background: paymentMethod === m ? '#38bdf8' : 'transparent',
                            color: paymentMethod === m ? '#0f172a' : '#94a3b8',
                            fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', transition: '0.2s'
                        }}
                    >
                        {m === 'card' ? '💳 Card' : m === 'btc' ? '₿ BTC' : '🏦 Bank'}
                    </button>
                ))}
            </div>
            
            <div style={{ minHeight: '160px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {paymentMethod === 'card' && (
                    <>
                        <div style={{ position: 'relative', marginBottom: '15px' }}>
                            <span style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', fontWeight: 700, color: '#38bdf8' }}>$</span>
                            <input 
                                autoFocus type="number" placeholder="0.00" value={addAmount}
                                onChange={(e) => setAddAmount(e.target.value)}
                                style={{ width: '100%', padding: '15px 15px 15px 35px', borderRadius: '14px', background: '#0f172a', border: '1px solid #334155', color: 'white', fontSize: '20px', outline: 'none' }}
                            />
                        </div>
                        <p style={{ fontSize: '12px', opacity: 0.5 }}>Instant deposit from Visa ending in 4290</p>
                    </>
                )}

                {paymentMethod === 'btc' && (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
                        <div style={{ padding: '10px', background: 'white', borderRadius: '12px' }}>
                           <div style={{ width: '100px', height: '100px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>QR CODE</div>
                        </div>
                        <div style={{ width: '100%', background: '#0f172a', padding: '12px', borderRadius: '10px', fontSize: '10px', fontFamily: 'monospace', color: '#fbbf24', border: '1px solid rgba(251, 191, 36, 0.2)' }}>
                            bc1qxy2kgdy6yn3el47u80Nh367pvn322...
                        </div>
                    </div>
                )}

                {paymentMethod === 'bank' && (
                    <div style={{ background: '#0f172a', padding: '15px', borderRadius: '15px', textAlign: 'left', fontSize: '13px' }}>
                        <div style={{ marginBottom: '10px' }}><span style={{ opacity: 0.5 }}>Bank:</span> Nova Global</div>
                        <div style={{ marginBottom: '10px' }}><span style={{ opacity: 0.5 }}>IBAN:</span> GB29 NOVA 0012 3456</div>
                        <div><span style={{ opacity: 0.5 }}>SWIFT:</span> NOVAGLB22</div>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
              <button onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '14px', borderRadius: '14px', border: 'none', background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              {paymentMethod === 'card' && (
                <button onClick={handleAddFunds} style={{ flex: 1, padding: '14px', borderRadius: '14px', border: 'none', background: '#38bdf8', color: '#0f172a', fontWeight: 800, cursor: 'pointer' }}>Confirm</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-components
function Header({ userName, searchTerm, setSearchTerm }) {
    return (
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', background: 'rgba(30, 41, 59, 0.6)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 10px 10px 40px', borderRadius: '12px', color: 'white', outline: 'none', fontSize: '14px', backdropFilter: 'blur(5px)' }} 
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <div style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>🔔<div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%', border: '2px solid #0f172a' }}></div></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}><p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>{userName}</p><p style={{ margin: 0, fontSize: '11px', opacity: 0.5 }}>Verified Account</p></div>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', backgroundColor: 'rgba(51, 65, 85, 0.8)', border: '2px solid #38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>HP</div>
          </div>
        </div>
      </header>
    );
}

function QuickTransfer({ onTransfer }) {
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    const handleSubmit = () => {
      if (!recipient || !amount) return alert("Please fill in all fields");
      onTransfer(recipient, amount);
      setRecipient('');
      setAmount('');
    };
    return (
      <section>
        <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Quick Transfer</h3>
        <div style={{ backgroundColor: 'rgba(30, 41, 59, 0.7)', backdropFilter: 'blur(10px)', padding: '25px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '15px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <input type="text" placeholder="Recipient Name" value={recipient} onChange={(e) => setRecipient(e.target.value)} style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white', outline: 'none' }} />
          <input type="number" placeholder="Amount ($)" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white', outline: 'none' }} />
          <button onClick={handleSubmit} style={{ background: '#38bdf8', color: '#0f172a', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 800, cursor: 'pointer', transition: '0.2s' }}>Send Money</button>
        </div>
      </section>
    );
}

export default App;