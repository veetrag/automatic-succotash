import React from 'react';
import { LayoutDashboard, Users, BookOpen, Settings, Zap } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
        <div style={{ width: '32px', height: '32px', background: 'var(--accent-blue)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Zap size={20} color="white" fill="white" />
        </div>
        <h2 style={{ fontSize: '18px', fontWeight: '600', m: 0 }}>Cockpit</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <NavItem icon={<Users size={20} />} label="Programs" />
        <NavItem icon={<Users size={20} />} label="Cohorts" />
        <NavItem icon={<BookOpen size={20} />} label="Content" />
        <NavItem icon={<Settings size={20} />} label="Settings" />
        
        <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
          <NavItem icon={<Zap size={20} />} label="Generate with AI" active={true} />
        </div>
      </nav>
      
      <div style={{ marginTop: 'auto', padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Powered by <strong>enParadigm AI</strong></p>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active }) {
  const baseStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 12px',
    borderRadius: '10px',
    cursor: 'pointer',
    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
    background: active ? 'linear-gradient(90deg, rgba(91, 140, 255, 0.1), transparent)' : 'transparent',
    borderLeft: active ? '3px solid var(--accent-blue)' : '3px solid transparent',
    transition: 'all 0.2s ease'
  };

  return (
    <div style={baseStyle} className="nav-item">
      {icon}
      <span style={{ fontSize: '14px', fontWeight: active ? '600' : '500' }}>{label}</span>
    </div>
  );
}
