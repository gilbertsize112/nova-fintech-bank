import { useState } from 'react';

export default function Header({ userName }) {
  const [search, setSearch] = useState('');

  return (
    <header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: '40px',
      paddingBottom: '20px',
      borderBottom: '1px solid rgba(255,255,255,0.05)'
    }}>
      {/* 1. Search Bar */}
      <div style={{ position: 'relative', width: '300px' }}>
        <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
        <input 
          type="text" 
          placeholder="Search transactions..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ 
            width: '100%',
            background: '#1e293b', 
            border: '1px solid #334155', 
            padding: '10px 10px 10px 40px', 
            borderRadius: '12px', 
            color: 'white', 
            outline: 'none',
            fontSize: '14px'
          }} 
        />
      </div>

      {/* 2. User Info & Notifications */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
        <div style={{ position: 'relative', cursor: 'pointer', fontSize: '20px' }}>
          🔔
          <div style={{ 
            position: 'absolute', 
            top: '-2px', 
            right: '-2px', 
            width: '8px', 
            height: '8px', 
            backgroundColor: '#ef4444', 
            borderRadius: '50%',
            border: '2px solid #0f172a' 
          }}></div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>{userName}</p>
            <p style={{ margin: 0, fontSize: '11px', opacity: 0.5 }}>Verified Member</p>
          </div>
          <div style={{ 
            width: '42px', 
            height: '42px', 
            borderRadius: '12px', 
            backgroundColor: '#334155', 
            border: '2px solid #38bdf8', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
      </div>
    </header>
  );
}