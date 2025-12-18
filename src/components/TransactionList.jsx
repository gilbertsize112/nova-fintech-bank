function TransactionList({ transactions }) {
  return (
    <div style={{ 
      backgroundColor: '#1e293b', 
      padding: '25px', 
      borderRadius: '24px',
      border: '1px solid rgba(255,255,255,0.05)',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
    }}>
      {/* Header with a "View All" button for professional look */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>Recent Activity</h3>
        <button style={{ 
          background: 'none', 
          border: 'none', 
          color: '#38bdf8', 
          fontSize: '12px', 
          fontWeight: 600, 
          cursor: 'pointer',
          opacity: 0.8
        }}>
          View All
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {transactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p style={{ opacity: 0.5, fontSize: '14px' }}>No transactions found.</p>
          </div>
        ) : (
          transactions.map((t, index) => (
            <div 
              key={t.id} 
              style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '12px',
                borderRadius: '16px',
                transition: 'all 0.2s ease',
                cursor: 'pointer',
                // This creates a subtle hover effect
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ 
                  fontSize: '20px', 
                  backgroundColor: '#0f172a', 
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: '1px solid rgba(255,255,255,0.05)'
                }}>
                  {t.icon}
                </span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: '15px', color: '#f8fafc' }}>{t.name}</p>
                  <p style={{ margin: 0, fontSize: '12px', opacity: 0.5, marginTop: '2px' }}>{t.date}</p>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ 
                  fontWeight: 700, 
                  fontSize: '15px',
                  color: t.amount > 0 ? '#4ade80' : '#f8fafc' 
                }}>
                  {t.amount > 0 ? '+' : '-'}${Math.abs(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TransactionList;