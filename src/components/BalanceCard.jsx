import { useState } from 'react';

function BalanceCard({ balance, onAddFunds }) {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = {
    width: '100%',
    // We removed the huge maxWidth to let it fit the sidebar naturally
    background: 'linear-gradient(135deg, #38bdf8 0%, #1d4ed8 100%)',
    padding: '16px 20px', // Tightened padding
    borderRadius: '20px', // Slightly smaller rounding
    boxShadow: isHovered ? '0 10px 20px rgba(56, 189, 248, 0.3)' : '0 4px 10px rgba(0,0,0,0.2)',
    transition: 'all 0.3s ease',
    transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
    cursor: 'pointer',
    marginBottom: '20px',
    boxSizing: 'border-box' // Ensures padding doesn't push the card out of the sidebar
  };

  return (
    <div 
      style={cardStyle} 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ margin: 0, fontSize: '10px', opacity: 0.8, fontWeight: 700, letterSpacing: '0.5px' }}>
          BALANCE
        </p>
        <span style={{ fontSize: '12px', opacity: 0.6 }}>USD</span>
      </div>

      <h2 style={{ fontSize: '24px', margin: '8px 0', fontWeight: 700 }}>
        ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </h2>

      <button 
        onClick={onAddFunds} 
        style={{ 
          width: '100%', // Full width button looks better on small cards
          marginTop: '10px', 
          backgroundColor: 'rgba(255,255,255,0.15)', 
          border: 'none', 
          padding: '8px', 
          borderRadius: '10px', 
          color: '#fff', 
          fontWeight: 600, 
          fontSize: '12px',
          cursor: 'pointer', 
          backdropFilter: 'blur(10px)',
          transition: '0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}
      >
        + Add Funds
      </button>
    </div>
  );
}

export default BalanceCard;