import React from 'react';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const InvoicePreview = ({ invoiceData }) => {
  const downloadPDF = async () => {
    const element = document.getElementById('invoice-preview');
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`invoice-${invoiceData.invoiceNumber}.pdf`);
  };

  return (
    <div className="card" style={{ background: 'var(--card-bg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)' }}>
          Invoice Preview
        </h2>
        <button onClick={downloadPDF} className="btn btn-secondary">
          <Download size={16} />
          Download PDF
        </button>
      </div>

      <div 
        id="invoice-preview"
        style={{
          background: 'white',
          padding: '40px',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#202124'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: '600', 
              color: '#1a73e8',
              marginBottom: '8px'
            }}>
              INVOICE
            </h1>
            <div style={{ color: '#5f6368' }}>
              <p style={{ marginBottom: '4px' }}>Invoice #: {invoiceData.invoiceNumber}</p>
              <p style={{ marginBottom: '4px' }}>Date: {invoiceData.date}</p>
              {invoiceData.dueDate && <p>Due Date: {invoiceData.dueDate}</p>}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
              {invoiceData.companyName}
            </h3>
            {invoiceData.companyAddress && (
              <div style={{ color: '#5f6368', marginBottom: '8px' }}>
                {invoiceData.companyAddress.split('\n').map((line, index) => (
                  <p key={index} style={{ margin: 0 }}>{line}</p>
                ))}
              </div>
            )}
            {invoiceData.companyEmail && <p style={{ margin: '4px 0' }}>{invoiceData.companyEmail}</p>}
            {invoiceData.companyPhone && <p style={{ margin: '4px 0' }}>{invoiceData.companyPhone}</p>}
          </div>
        </div>

        {/* Bill To */}
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: '#1a73e8' }}>
            Bill To:
          </h3>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '8px' }}>
              {invoiceData.clientName}
            </h4>
            {invoiceData.clientAddress && (
              <div style={{ color: '#5f6368', marginBottom: '8px' }}>
                {invoiceData.clientAddress.split('\n').map((line, index) => (
                  <p key={index} style={{ margin: 0 }}>{line}</p>
                ))}
              </div>
            )}
            {invoiceData.clientEmail && <p style={{ margin: '4px 0' }}>{invoiceData.clientEmail}</p>}
          </div>
        </div>

        {/* Items Table */}
        <div style={{ marginBottom: '40px' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            border: '1px solid #dadce0'
          }}>
            <thead>
              <tr style={{ background: '#f8f9fa' }}>
                <th style={{ 
                  padding: '12px', 
                  textAlign: 'left', 
                  borderBottom: '1px solid #dadce0',
                  fontWeight: '600'
                }}>
                  Description
                </th>
                <th style={{ 
                  padding: '12px', 
                  textAlign: 'right', 
                  borderBottom: '1px solid #dadce0',
                  fontWeight: '600'
                }}>
                  Quantity
                </th>
                <th style={{ 
                  padding: '12px', 
                  textAlign: 'right', 
                  borderBottom: '1px solid #dadce0',
                  fontWeight: '600'
                }}>
                  Rate
                </th>
                <th style={{ 
                  padding: '12px', 
                  textAlign: 'right', 
                  borderBottom: '1px solid #dadce0',
                  fontWeight: '600'
                }}>
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item) => (
                <tr key={item.id}>
                  <td style={{ 
                    padding: '12px', 
                    borderBottom: '1px solid #dadce0',
                    verticalAlign: 'top'
                  }}>
                    {item.description || 'Item description'}
                  </td>
                  <td style={{ 
                    padding: '12px', 
                    textAlign: 'right', 
                    borderBottom: '1px solid #dadce0'
                  }}>
                    {item.quantity}
                  </td>
                  <td style={{ 
                    padding: '12px', 
                    textAlign: 'right', 
                    borderBottom: '1px solid #dadce0'
                  }}>
                    ₹{item.rate.toFixed(2)}
                  </td>
                  <td style={{ 
                    padding: '12px', 
                    textAlign: 'right', 
                    borderBottom: '1px solid #dadce0'
                  }}>
                    ₹{item.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '300px' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '8px',
              paddingBottom: '8px',
              borderBottom: '1px solid #dadce0'
            }}>
              <span>Subtotal:</span>
              <span>₹{invoiceData.subtotal.toFixed(2)}</span>
            </div>
            {invoiceData.tax > 0 && (
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: '8px',
                paddingBottom: '8px',
                borderBottom: '1px solid #dadce0'
              }}>
                <span>Tax ({invoiceData.tax}%):</span>
                <span>₹{((invoiceData.subtotal * invoiceData.tax) / 100).toFixed(2)}</span>
              </div>
            )}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              fontSize: '18px',
              fontWeight: '600',
              paddingTop: '8px',
              borderTop: '2px solid #1a73e8'
            }}>
              <span>Total:</span>
              <span>₹{invoiceData.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        {invoiceData.notes && (
          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #dadce0' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: '#1a73e8' }}>
              Notes:
            </h3>
            <p style={{ color: '#5f6368', whiteSpace: 'pre-wrap' }}>
              {invoiceData.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div style={{ 
          marginTop: '60px', 
          paddingTop: '20px', 
          borderTop: '1px solid #dadce0',
          textAlign: 'center',
          color: '#5f6368',
          fontSize: '12px'
        }}>
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview; 