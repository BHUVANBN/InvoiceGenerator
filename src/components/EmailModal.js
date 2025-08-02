import React, { useState } from 'react';
import { X, Send } from 'lucide-react';

const EmailModal = ({ invoiceData, onClose }) => {
  const [emailData, setEmailData] = useState({
    to: invoiceData.clientEmail || '',
    subject: `Invoice #${invoiceData.invoiceNumber} from ${invoiceData.companyName}`,
    message: `Dear ${invoiceData.clientName},

Please find attached the invoice #${invoiceData.invoiceNumber} for the amount of ₹${invoiceData.total.toFixed(2)}.

Invoice Details:
- Invoice Number: ${invoiceData.invoiceNumber}
- Date: ${invoiceData.date}
- Due Date: ${invoiceData.dueDate || 'Not specified'}
- Total Amount: ₹${invoiceData.total.toFixed(2)}

Please let us know if you have any questions.

Best regards,
${invoiceData.companyName}`
  });
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setMessage('');

    // Simulate email sending
    setTimeout(() => {
      setIsSending(false);
      setMessage({ type: 'success', text: 'Email sent successfully!' });
      
      // Close modal after 2 seconds
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 2000);
  };

  return (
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
      <div className="card" style={{ 
        maxWidth: '600px', 
        width: '100%', 
        maxHeight: '90vh',
        overflow: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '500' }}>
            Send Invoice via Email
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: '#5f6368',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {message && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
              To *
            </label>
            <input
              type="email"
              name="to"
              value={emailData.to}
              onChange={handleChange}
              className="input"
              placeholder="client@example.com"
              required
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={emailData.subject}
              onChange={handleChange}
              className="input"
              placeholder="Email subject"
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
              Message
            </label>
            <textarea
              name="message"
              value={emailData.message}
              onChange={handleChange}
              className="input"
              rows="12"
              placeholder="Email message"
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={isSending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn"
              disabled={isSending}
            >
              {isSending ? (
                <>
                  <div className="spinner" style={{ width: '16px', height: '16px' }}></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Email
                </>
              )}
            </button>
          </div>
        </form>

        <div style={{ 
          marginTop: '24px', 
          padding: '16px', 
          background: 'var(--bg-secondary)', 
          borderRadius: '8px',
          fontSize: '12px',
          color: 'var(--text-secondary)',
          border: '1px solid var(--border-color)'
        }}>
          <p style={{ marginBottom: '8px', fontWeight: '500' }}>Note:</p>
          <p>This is a demo application. In a real implementation, you would integrate with an email service like EmailJS, SendGrid, or your own backend API to actually send emails.</p>
        </div>
      </div>
    </div>
  );
};

export default EmailModal; 