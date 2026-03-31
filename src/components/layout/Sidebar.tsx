import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, PhoneCall, Settings, LogOut, Mic2 } from 'lucide-react';
import { useAuthStore } from '../../store/auth';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Users, label: 'Agents', path: '/agents' },
  { icon: PhoneCall, label: 'Call Logs', path: '/calls' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const Sidebar = () => {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className="sidebar glass"
      style={{
        width: '260px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem 1.25rem',
        position: 'sticky',
        top: 0,
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '2.5rem',
          paddingLeft: '4px',
        }}
      >
        <div
          className="grad-primary"
          style={{
            borderRadius: '10px',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Mic2 size={20} color="white" />
        </div>
        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>VoiceCloud</h1>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {navItems.map((item) => (
            <li key={item.path} style={{ marginBottom: '4px' }}>
              <NavLink
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  color: isActive ? 'var(--text-main)' : 'var(--text-dim)',
                  background: isActive ? 'rgba(99,102,241,0.1)' : 'transparent',
                  border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
                  transition: 'var(--transition)',
                  fontSize: '0.9rem',
                })}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          width: '100%',
          padding: '10px 14px',
          borderRadius: '10px',
          background: 'transparent',
          border: '1px solid transparent',
          color: 'var(--danger)',
          cursor: 'pointer',
          fontSize: '0.9rem',
          transition: 'var(--transition)',
        }}
      >
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;
