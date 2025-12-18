import { useState } from 'react';

const TRANSACTIONS = [
  { id: 1, name: 'Netflix Premium', amount: -15.99, date: 'Dec 15', icon: '🎬' },
  { id: 2, name: 'Apple Store', amount: -1200.0, date: 'Dec 14', icon: '💻' },
  { id: 3, name: 'Salary Deposit', amount: 4500.0, date: 'Dec 12', icon: '💰' },
  { id: 4, name: 'Starbucks', amount: -8.5, date: 'Dec 10', icon: '☕' },
];

function App() {
  const [balance, setBalance] = useState(5000.75);

  return (
    <div style={{ display: 'flex', backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8fafc', fontFamily: '"Inter", sans-serif' }}>
      
      {/* 1. LEFT SIDEBAR (The Navigation & Fixed Info) */}
      <aside style={{ width: '300px', backgroundColor: '#1e293b', padding: '40px 25px', borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>Nova<span style={{ color: '#38bdf8' }}>Bank</span></h1>
          <p style={{ margin: 0, opacity: 0.5, fontSize: '12px', marginTop: '5px' }}>PREMIUM ACCOUNT</p>
        </div>

        {/* This Card stays in the Sidebar now - it won't cover anything */}
        <div style={{ background: 'linear-gradient(135deg, #38bdf8, #1d4ed8)', padding: '20px', borderRadius: '20px', boxShadow: '0 10px 20px rgba(0,0,0,0.2)' }}>
          <p style={{ margin: 0, fontSize: '11px', fontWeight: 600, opacity: 0.8 }}>BALANCE</p>
          <h2 style={{ margin: '5px 0', fontSize: '26px' }}>${balance.toLocaleString()}</h2>
          <button onClick={() => setBalance(prev => prev + 500)} style={{ border: 'none', background: 'rgba(255,255,255,0.2)', color: '#white', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600, marginTop: '10px', color: 'white' }}>+ Add Funds</button>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
          {['Dashboard', 'Transactions', 'Cards', 'Savings'].map(item => (
            <div key={item} style={{ padding: '12px 15px', borderRadius: '12px', cursor: 'pointer', backgroundColor: item === 'Dashboard' ? '#334155' : 'transparent', color: item === 'Dashboard' ? '#38bdf8' : 'inherit' }}>{item}</div>
          ))}
        </nav>
      </aside>

      {/* 2. MAIN CONTENT (The Dynamic Area) */}
      <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', margin: 0 }}>Dashboard Overview</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <span style={{ fontSize: '14px', opacity: 0.7 }}>Welcome back, **HP**</span>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#334155', border: '2px solid #38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>HP</div>
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px' }}>
          
          {/* QUICK ACTIONS SECTION */}
          <section>
             <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Quick Transfer</h3>
             <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '24px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="text" placeholder="Recipient Name" style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white' }} />
                <input type="number" placeholder="Amount ($)" style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white' }} />
                <button style={{ background: '#38bdf8', color: '#0f172a', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: 800, cursor: 'pointer' }}>Send Money</button>
             </div>
          </section>

          {/* ACTIVITY SECTION */}
          <section>
            <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Recent Activity</h3>
            {TRANSACTIONS.map((t) => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', backgroundColor: '#1e293b', borderRadius: '16px', marginBottom: '12px', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ background: '#0f172a', padding: '8px', borderRadius: '10px' }}>{t.icon}</span>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '14px' }}>{t.name}</p>
                    <p style={{ margin: 0, opacity: 0.5, fontSize: '12px' }}>{t.date}</p>
                  </div>
                </div>
                <span style={{ fontWeight: 700, fontSize: '14px', color: t.amount > 0 ? '#4ade80' : '#f8fafc' }}>
                  {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;