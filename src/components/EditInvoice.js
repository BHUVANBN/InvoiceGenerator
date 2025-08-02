import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, Mail, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import InvoicePreview from './InvoicePreview';
import EmailModal from './EmailModal';

const EditInvoice = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showPreview, setShowPreview] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: '',
    date: '',
    dueDate: '',
    companyName: '',
    companyAddress: '',
    companyEmail: '',
    companyPhone: '',
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    items: [],
    subtotal: 0,
    tax: 0,
    total: 0,
    notes: '',
    status: 'pending'
  });

  useEffect(() => {
    loadInvoice();
  }, [id]);

  useEffect(() => {
    // Calculate totals
    const subtotal = invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
    const tax = (subtotal * invoiceData.tax) / 100;
    const total = subtotal + tax;

    setInvoiceData(prev => ({
      ...prev,
      subtotal: subtotal,
      total: total
    }));
  }, [invoiceData.items, invoiceData.tax]);

  const loadInvoice = () => {
    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    const invoice = invoices.find(inv => inv.id === parseInt(id));
    
    if (invoice) {
      setInvoiceData(invoice);
    } else {
      setMessage({ type: 'error', text: 'Invoice not found!' });
      setTimeout(() => navigate('/invoices'), 2000);
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleItemChange = (itemId, field, value) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.map(item => {
        if (item.id === itemId) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'quantity' || field === 'rate') {
            updatedItem.amount = updatedItem.quantity * updatedItem.rate;
          }
          return updatedItem;
        }
        return item;
      })
    }));
  };

  const addItem = () => {
    const newId = Math.max(...invoiceData.items.map(item => item.id), 0) + 1;
    setInvoiceData(prev => ({
      ...prev,
      items: [...prev.items, {
        id: newId,
        description: '',
        quantity: 1,
        rate: 0,
        amount: 0
      }]
    }));
  };

  const removeItem = (itemId) => {
    if (invoiceData.items.length > 1) {
      setInvoiceData(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== itemId)
      }));
    }
  };

  const saveInvoice = () => {
    if (!invoiceData.clientName || !invoiceData.companyName) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' });
      return;
    }

    const invoices = JSON.parse(localStorage.getItem('invoices') || '[]');
    const updatedInvoices = invoices.map(inv => 
      inv.id === parseInt(id) ? { ...invoiceData, id: parseInt(id) } : inv
    );
    
    localStorage.setItem('invoices', JSON.stringify(updatedInvoices));
    
    setMessage({ type: 'success', text: 'Invoice updated successfully!' });
    setTimeout(() => {
      navigate('/invoices');
    }, 1500);
  };

  const clearMessage = () => {
    setMessage('');
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '24px' }}>
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-primary)' }}>
            Edit Invoice
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
            Modify the invoice details below
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn btn-secondary"
          >
            {showPreview ? <EyeOff size={20} /> : <Eye size={20} />}
            {showPreview ? 'Hide Preview' : 'Preview'}
          </button>
          <button onClick={saveInvoice} className="btn">
            <Save size={20} />
            Update Invoice
          </button>
        </div>
      </div>

      {message && (
        <div className={`message ${message.type}`} onClick={clearMessage}>
          {message.text}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: showPreview ? '1fr 1fr' : '1fr', gap: '24px' }}>
        {/* Form */}
        <div>
          <div className="card">
            <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '16px', color: 'var(--text-primary)' }}>
              Invoice Details
            </h2>
            
            <div className="grid grid-2">
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                  Invoice Number *
                </label>
                <input
                  type="text"
                  name="invoiceNumber"
                  value={invoiceData.invoiceNumber}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={invoiceData.date}
                  onChange={handleInputChange}
                  className="input"
                />
              </div>
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                value={invoiceData.dueDate}
                onChange={handleInputChange}
                className="input"
              />
            </div>
          </div>

          {/* Company Information */}
          <div className="card">
            <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '16px', color: 'var(--text-primary)' }}>
              Your Company Information
            </h2>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Company Name *
              </label>
              <input
                type="text"
                name="companyName"
                value={invoiceData.companyName}
                onChange={handleInputChange}
                className="input"
                placeholder="Your Company Name"
                required
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Company Address
              </label>
              <textarea
                name="companyAddress"
                value={invoiceData.companyAddress}
                onChange={handleInputChange}
                className="input"
                placeholder="Company Address"
                rows="3"
                style={{ resize: 'vertical' }}
              />
            </div>

            <div className="grid grid-2">
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                  Email
                </label>
                <input
                  type="email"
                  name="companyEmail"
                  value={invoiceData.companyEmail}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="company@example.com"
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  name="companyPhone"
                  value={invoiceData.companyPhone}
                  onChange={handleInputChange}
                  className="input"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          </div>

          {/* Client Information */}
          <div className="card">
            <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '16px', color: 'var(--text-primary)' }}>
              Client Information
            </h2>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Client Name *
              </label>
              <input
                type="text"
                name="clientName"
                value={invoiceData.clientName}
                onChange={handleInputChange}
                className="input"
                placeholder="Client Name"
                required
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Client Email
              </label>
              <input
                type="email"
                name="clientEmail"
                value={invoiceData.clientEmail}
                onChange={handleInputChange}
                className="input"
                placeholder="client@example.com"
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Client Address
              </label>
              <textarea
                name="clientAddress"
                value={invoiceData.clientAddress}
                onChange={handleInputChange}
                className="input"
                placeholder="Client Address"
                rows="3"
                style={{ resize: 'vertical' }}
              />
            </div>
          </div>

          {/* Items */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)' }}>
                Items
              </h2>
              <button onClick={addItem} className="btn btn-secondary">
                <Plus size={16} />
                Add Item
              </button>
            </div>

            {invoiceData.items.map((item, index) => (
              <div key={item.id} style={{ 
                border: '1px solid var(--border-color)', 
                borderRadius: '8px', 
                padding: '16px', 
                marginBottom: '12px',
                background: 'var(--bg-secondary)',
                transition: 'background-color 0.3s ease, border-color 0.3s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>Item {index + 1}</h4>
                  {invoiceData.items.length > 1 && (
                    <button
                      onClick={() => removeItem(item.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#d93025',
                        padding: '4px'
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--text-primary)' }}>
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    className="input"
                    placeholder="Item description"
                  />
                </div>

                <div className="grid grid-3">
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--text-primary)' }}>
                      Quantity
                    </label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      className="input"
                      min="0"
                      step="1"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--text-primary)' }}>
                      Rate (₹)
                    </label>
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      className="input"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500', color: 'var(--text-primary)' }}>
                      Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={item.amount.toFixed(2)}
                      className="input"
                      readOnly
                      style={{ background: 'var(--hover-bg)' }}
                    />
                  </div>
                </div>
              </div>
            ))}

            <div style={{ 
              borderTop: '1px solid var(--border-color)', 
              paddingTop: '16px', 
              marginTop: '16px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-primary)' }}>
                <span>Subtotal:</span>
                <span>₹{invoiceData.subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: 'var(--text-primary)' }}>
                <span>Tax (%):</span>
                <input
                  type="number"
                  name="tax"
                  value={invoiceData.tax}
                  onChange={handleInputChange}
                  style={{
                    width: '80px',
                    padding: '4px 8px',
                    border: '1px solid var(--border-color)',
                    borderRadius: '4px',
                    textAlign: 'right',
                    background: 'var(--input-bg)',
                    color: 'var(--text-primary)'
                  }}
                  min="0"
                  max="100"
                  step="0.01"
                />
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                fontSize: '18px', 
                fontWeight: '600',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '8px',
                color: 'var(--text-primary)'
              }}>
                <span>Total:</span>
                <span>₹{invoiceData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="card">
            <h2 style={{ fontSize: '20px', fontWeight: '500', marginBottom: '16px', color: 'var(--text-primary)' }}>
              Additional Notes
            </h2>
            <textarea
              name="notes"
              value={invoiceData.notes}
              onChange={handleInputChange}
              className="input"
              placeholder="Any additional notes or terms..."
              rows="4"
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>

        {/* Preview */}
        {showPreview && (
          <div style={{ position: 'sticky', top: '88px' }}>
            <InvoicePreview invoiceData={invoiceData} />
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button
                onClick={() => setShowEmailModal(true)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                <Mail size={20} />
                Send Email
              </button>
            </div>
          </div>
        )}
      </div>

      {showEmailModal && (
        <EmailModal
          invoiceData={invoiceData}
          onClose={() => setShowEmailModal(false)}
        />
      )}
    </div>
  );
};

export default EditInvoice; 