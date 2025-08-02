import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, DollarSign, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalInvoices: 0,
    totalAmount: 0,
    paidInvoices: 0,
    pendingInvoices: 0
  });

  useEffect(() => {
    // Load invoices from localStorage and calculate stats
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    const totalAmount = invoices.reduce((sum, invoice) => sum + parseFloat(invoice.total || 0), 0);
    const paidInvoices = invoices.filter(invoice => invoice.status === 'paid').length;
    const pendingInvoices = invoices.filter(invoice => invoice.status === 'pending').length;

    setStats({
      totalInvoices: invoices.length,
      totalAmount: totalAmount.toFixed(2),
      paidInvoices,
      pendingInvoices
    });
  }, []);

  const recentInvoices = JSON.parse(localStorage.getItem('invoices') || '[]')
    .slice(-5)
    .reverse();

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)' }}>
          Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
          Welcome back! Here's an overview of your invoices.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-3 mb-32">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              background: '#e8f0fe',
              padding: '12px',
              borderRadius: '8px',
              color: '#1a73e8'
            }}>
              <FileText size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px', color: 'var(--text-primary)' }}>
                {stats.totalInvoices}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Total Invoices</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              background: '#e6f4ea',
              padding: '12px',
              borderRadius: '8px',
              color: '#34a853'
            }}>
              <DollarSign size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px', color: 'var(--text-primary)' }}>
                ₹{stats.totalAmount}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Total Amount</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              background: '#fef7e0',
              padding: '12px',
              borderRadius: '8px',
              color: '#f9ab00'
            }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px', color: 'var(--text-primary)' }}>
                {stats.paidInvoices}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Paid Invoices</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-32">
        <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '16px', color: 'var(--text-primary)' }}>
          Quick Actions
        </h2>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/create-invoice" className="btn">
            <Plus size={20} />
            Create New Invoice
          </Link>
          <Link to="/invoices" className="btn btn-secondary">
            <FileText size={20} />
            View All Invoices
          </Link>
        </div>
      </div>

      {/* Recent Invoices */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)' }}>
            Recent Invoices
          </h2>
          <Link to="/invoices" style={{ color: '#1a73e8', textDecoration: 'none', fontSize: '14px' }}>
            View all
          </Link>
        </div>

        {recentInvoices.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
            <FileText size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <p>No invoices yet. Create your first invoice to get started!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '8px',
                  background: 'var(--bg-secondary)',
                  transition: 'background-color 0.3s ease, border-color 0.3s ease'
                }}
              >
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px', color: 'var(--text-primary)' }}>
                    {invoice.clientName}
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Invoice #{invoice.invoiceNumber}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px', color: 'var(--text-primary)' }}>
                    ₹{invoice.total}
                  </p>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500',
                    background: invoice.status === 'paid' ? '#e6f4ea' : '#fef7e0',
                    color: invoice.status === 'paid' ? '#137333' : '#f9ab00'
                  }}>
                    {invoice.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 