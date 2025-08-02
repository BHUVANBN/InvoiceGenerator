import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, LogOut, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '64px',
      background: 'var(--card-bg)',
      borderBottom: '1px solid var(--border-color)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      transition: 'background-color 0.3s ease, border-color 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <h1 style={{ 
              fontSize: '20px', 
              fontWeight: '500', 
              color: '#1a73e8',
              margin: 0
            }}>
              Invoice Generator
            </h1>
          </Link>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Link 
              to="/dashboard" 
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                color: isActive('/dashboard') ? '#1a73e8' : 'var(--text-secondary)',
                background: isActive('/dashboard') ? '#e8f0fe' : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              Dashboard
            </Link>
            <Link 
              to="/create-invoice" 
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                color: isActive('/create-invoice') ? '#1a73e8' : 'var(--text-secondary)',
                background: isActive('/create-invoice') ? '#e8f0fe' : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              Create Invoice
            </Link>
            <Link 
              to="/invoices" 
              style={{
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                color: isActive('/invoices') ? '#1a73e8' : 'var(--text-secondary)',
                background: isActive('/invoices') ? '#e8f0fe' : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              My Invoices
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={16} style={{ color: 'var(--text-secondary)' }} />
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              {user?.name || user?.email}
            </span>
          </div>
          
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--hover-bg)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          <button
            onClick={onLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: 'var(--text-secondary)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '14px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'var(--hover-bg)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
            }}
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 