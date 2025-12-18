import { useState } from 'react';

export default function Settings() {
  const [activeSection, setActiveSection] = useState('Profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const menuItems = [
    { name: 'Profile', icon: '👤' },
    { name: 'Security', icon: '🔒' },
    { name: 'Notifications', icon: '🔔' },
    { name: 'Preferences', icon: '🎨' }
  ];

  const handleSave = () => {
    setIsSaving(true);
    // Simulate an API call
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  return (
    <div style={{ 
      display: 'flex', 
      background: 'rgba(30, 41, 59, 0.4)', 
      borderRadius: '28px', 
      border: '1px solid rgba(255,255,255,0.1)',
      minHeight: '550px',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Settings Sub-Sidebar */}
      <div style={{ 
        width: '200px', 
        borderRight: '1px solid rgba(255,255,255,0.1)', 
        padding: '20px',
        background: 'rgba(15, 23, 42, 0.3)'
      }}>
        {menuItems.map(item => (
          <div 
            key={item.name}
            onClick={() => setActiveSection(item.name)}
            style={{
              padding: '12px 15px',
              borderRadius: '12px',
              cursor: 'pointer',
              marginBottom: '5px',
              fontSize: '14px',
              display: 'flex',
              gap: '10px',
              backgroundColor: activeSection === item.name ? '#38bdf8' : 'transparent',
              color: activeSection === item.name ? '#0f172a' : '#94a3b8',
              fontWeight: 600,
              transition: '0.2s'
            }}
          >
            <span>{item.icon}</span> {item.name}
          </div>
        ))}
      </div>

      {/* Settings Content Area */}
      <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          {activeSection === 'Profile' && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <h3 style={{ marginTop: 0 }}>Profile Settings</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold', color: '#0f172a' }}>HP</div>
                <button style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid #38bdf8', color: '#38bdf8', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '12px' }}>Change Avatar</button>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <SettingInput label="Full Name" value="HP User" />
                <SettingInput label="Email Address" value="user@hp-nova.com" />
                <SettingInput label="Phone Number" value="+1 (555) 000-1234" />
                <SettingInput label="Location" value="New York, USA" />
              </div>
            </div>
          )}

          {activeSection === 'Security' && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <h3 style={{ marginTop: 0 }}>Security & Privacy</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <SecurityToggle title="Two-Factor Authentication" description="Secure your account with SMS codes" active={true} />
                <SecurityToggle title="Biometric Login" description="Use FaceID or Fingerprint to login" active={false} />
                <SecurityToggle title="Email Alerts" description="Get notified of every login attempt" active={true} />
              </div>
            </div>
          )}
        </div>

        {/* --- THE SAVE BUTTON --- */}
        <div style={{ 
          marginTop: '40px', 
          paddingTop: '20px', 
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: '15px'
        }}>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            style={{ 
              background: '#38bdf8', 
              color: '#0f172a', 
              border: 'none', 
              padding: '12px 30px', 
              borderRadius: '12px', 
              fontWeight: 800, 
              cursor: isSaving ? 'not-allowed' : 'pointer',
              opacity: isSaving ? 0.7 : 1,
              transition: 'all 0.2s'
            }}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
          
          {showSuccess && (
            <span style={{ color: '#4ade80', fontSize: '14px', fontWeight: 600, animation: 'fadeIn 0.3s ease' }}>
              ✓ Changes saved successfully!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Helper components remain the same
function SettingInput({ label, value }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ fontSize: '12px', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</label>
      <input type="text" defaultValue={value} style={{ background: '#0f172a', border: '1px solid #334155', padding: '12px', borderRadius: '12px', color: 'white', outline: 'none' }} />
    </div>
  );
}

function SecurityToggle({ title, description, active }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px' }}>
      <div>
        <div style={{ fontWeight: 600, fontSize: '14px' }}>{title}</div>
        <div style={{ fontSize: '12px', opacity: 0.5 }}>{description}</div>
      </div>
      <div style={{ width: '40px', height: '20px', background: active ? '#38bdf8' : '#334155', borderRadius: '20px', position: 'relative', cursor: 'pointer' }}>
        <div style={{ width: '16px', height: '16px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: active ? '22px' : '2px', transition: '0.2s' }} />
      </div>
    </div>
  );
}