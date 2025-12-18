// Added activeTab and setActiveTab to the props
export default function Sidebar({ balance, onAddFunds, activeTab, setActiveTab }) {
  const navItems = [
    { name: 'Dashboard', icon: '🏠' },
    { name: 'Transactions', icon: '📊' },
    { name: 'Cards', icon: '💳' },
    { name: 'Savings', icon: '🛡️' },
    { name: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside style={{ 
      width: '300px', 
      backgroundColor: 'rgba(30, 41, 59, 0.7)', 
      backdropFilter: 'blur(12px)',
      padding: '40px 25px', 
      borderRight: '1px solid rgba(255,255,255,0.1)', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'space-between',
      height: '100vh',
      position: 'sticky',
      top: 0
    }}>
      <div>
        {/* Logo Section */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>Nova<span style={{ color: '#38bdf8' }}>Bank</span></h1>
          <p style={{ margin: 0, opacity: 0.5, fontSize: '12px', marginTop: '5px' }}>PREMIUM ACCOUNT</p>
        </div>

        {/* Balance Card */}
        <div style={{ 
          background: 'rgba(56, 189, 248, 0.15)', 
          border: '1px solid rgba(56, 189, 248, 0.3)', 
          padding: '20px', 
          borderRadius: '24px',
          marginBottom: '30px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <p style={{ margin: 0, fontSize: '11px', fontWeight: 600, opacity: 0.8 }}>TOTAL BALANCE</p>
          <h2 style={{ margin: '5px 0', fontSize: '24px' }}>${balance.toLocaleString()}</h2>
          <button 
            onClick={onAddFunds}
            style={{ 
              border: 'none', 
              background: '#38bdf8', 
              color: '#0f172a', 
              padding: '10px 12px', 
              borderRadius: '12px', 
              cursor: 'pointer', 
              fontSize: '12px', 
              fontWeight: 700, 
              marginTop: '10px',
              width: '100%',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            + Add Funds
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map(item => (
            <div 
              key={item.name} 
              // THIS UPDATES THE PAGE WHEN CLICKED
              onClick={() => setActiveTab(item.name)} 
              style={{ 
                padding: '12px 15px', 
                borderRadius: '14px', 
                cursor: 'pointer', 
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                // Now uses the activeTab prop to decide if it should be blue
                backgroundColor: activeTab === item.name ? 'rgba(56, 189, 248, 0.1)' : 'transparent', 
                color: activeTab === item.name ? '#38bdf8' : '#94a3b8',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if(activeTab !== item.name) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.color = '#f8fafc';
                }
              }}
              onMouseLeave={(e) => {
                if(activeTab !== item.name) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#94a3b8';
                }
              }}
            >
              <span style={{ fontSize: '18px' }}>{item.icon}</span>
              <span style={{ fontWeight: activeTab === item.name ? 600 : 500 }}>{item.name}</span>
            </div>
          ))}
        </nav>
      </div>

      {/* Logout Section */}
      <div 
        style={{ 
          padding: '15px', 
          margin: '0 -10px',
          borderRadius: '14px',
          color: '#ef4444', 
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 600,
          fontSize: '14px',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <span>🚪</span> Logout
      </div>
    </aside>
  );
}