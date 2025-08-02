import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Edit, Mail, Trash2, Plus, X, Eye } from 'lucide-react';
import InvoicePreview from './InvoicePreview';
import EmailModal from './EmailModal';

const InvoiceList = () => {
  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = () => {
    const savedInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    setInvoices(savedInvoices);
  };

  const filterInvoices = useCallback(() => {
    let filtered = invoices;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(invoice =>
        invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.companyName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(invoice => invoice.status === statusFilter);
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setFilteredInvoices(filtered);
  }, [invoices, searchTerm, statusFilter]);

  useEffect(() => {
    filterInvoices();
  }, [filterInvoices]);

  const deleteInvoice = (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      const updatedInvoices = invoices.filter(invoice => invoice.id !== id);
      localStorage.setItem('invoices', JSON.stringify(updatedInvoices));
      setInvoices(updatedInvoices);
      setMessage({ type: 'success', text: 'Invoice deleted successfully!' });
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const updateInvoiceStatus = (id, status) => {
    const updatedInvoices = invoices.map(invoice =>
      invoice.id === id ? { ...invoice, status } : invoice
    );
    localStorage.setItem('invoices', JSON.stringify(updatedInvoices));
    setInvoices(updatedInvoices);
    setMessage({ type: 'success', text: 'Invoice status updated!' });
    setTimeout(() => setMessage(''), 3000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return { background: '#e6f4ea', color: '#137333' };
      case 'pending':
        return { background: '#fef7e0', color: '#f9ab00' };
      case 'overdue':
        return { background: '#fce8e6', color: '#c5221f' };
      default:
        return { background: '#f1f3f4', color: '#5f6368' };
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)' }}>
            My Invoices
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
            Manage and track all your invoices
          </p>
        </div>
        <Link to="/create-invoice" className="btn">
          <Plus size={20} />
          Create Invoice
        </Link>
      </div>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Filters */}
      <div className="card mb-24">
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: 'var(--text-secondary)' 
              }} />
              <input
                type="text"
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input"
                style={{ paddingLeft: '44px' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                fontSize: '14px',
                background: 'var(--input-bg)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>
      </div>

      {/* Invoices List */}
      {filteredInvoices.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ marginBottom: '16px' }}>
            <Search size={48} style={{ opacity: 0.5, color: 'var(--text-secondary)' }} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)' }}>
            {searchTerm || statusFilter !== 'all' ? 'No invoices found' : 'No invoices yet'}
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'Create your first invoice to get started'
            }
          </p>
          {!searchTerm && statusFilter === 'all' && (
            <Link to="/create-invoice" className="btn">
              <Plus size={20} />
              Create First Invoice
            </Link>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredInvoices.map((invoice) => (
            <div key={invoice.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '500', color: 'var(--text-primary)' }}>
                      {invoice.clientName}
                    </h3>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: '500',
                      ...getStatusColor(invoice.status)
                    }}>
                      {invoice.status}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '24px', marginBottom: '12px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <span>Invoice #{invoice.invoiceNumber}</span>
                    <span>Date: {formatDate(invoice.date)}</span>
                    {invoice.dueDate && <span>Due: {formatDate(invoice.dueDate)}</span>}
                  </div>
                  
                  <div style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-primary)' }}>
                    Total: ₹{invoice.total.toFixed(2)}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => {
                      setSelectedInvoice(invoice);
                      setShowPreview(true);
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '8px 12px' }}
                  >
                    <Eye size={16} />
                    View
                  </button>
                  
                  <Link
                    to={`/edit-invoice/${invoice.id}`}
                    className="btn btn-secondary"
                    style={{ padding: '8px 12px', textDecoration: 'none' }}
                  >
                    <Edit size={16} />
                    Edit
                  </Link>
                  
                  <button
                    onClick={() => {
                      setSelectedInvoice(invoice);
                      setShowEmailModal(true);
                    }}
                    className="btn btn-secondary"
                    style={{ padding: '8px 12px' }}
                  >
                    <Mail size={16} />
                    Email
                  </button>
                  
                  <select
                    value={invoice.status}
                    onChange={(e) => updateInvoiceStatus(invoice.id, e.target.value)}
                    style={{
                      padding: '8px 12px',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '14px',
                      background: 'var(--input-bg)',
                      color: 'var(--text-primary)',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="overdue">Overdue</option>
                  </select>
                  
                  <button
                    onClick={() => deleteInvoice(invoice.id)}
                    className="btn btn-danger"
                    style={{ padding: '8px 12px' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && selectedInvoice && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{ 
            maxWidth: '800px', 
            width: '100%', 
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'white' }}>
                Invoice Preview
              </h2>
              <button
                onClick={() => setShowPreview(false)}
                style={{
                  background: 'white',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                  borderRadius: '8px',
                  color: '#5f6368'
                }}
              >
                <X size={20} />
              </button>
            </div>
            <InvoicePreview invoiceData={selectedInvoice} />
          </div>
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal && selectedInvoice && (
        <EmailModal
          invoiceData={selectedInvoice}
          onClose={() => setShowEmailModal(false)}
        />
      )}
    </div>
  );
};

export default InvoiceList; 