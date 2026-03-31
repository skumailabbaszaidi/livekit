import { Bell, User } from 'lucide-react';
import { useAuthStore } from '../../store/auth';

const TopBar = () => {
  const user = useAuthStore((s) => s.user);

  return (
    <header
      className="glass-morphism"
      style={{
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        gap: '1rem',
        flexShrink: 0,
      }}
    >
      <button
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-dim)',
          cursor: 'pointer',
          padding: '6px',
          borderRadius: '8px',
        }}
      >
        <Bell size={18} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          className="grad-primary"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <User size={16} color="white" />
        </div>
        <div>
          <p style={{ fontWeight: 500, fontSize: '0.85rem', margin: 0 }}>
            {user?.name ?? 'User'}
          </p>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', margin: 0 }}>
            {user?.role ?? 'Member'}
          </p>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
