# Invoice Generator App

A modern, clean React-based invoice generator application with Google-style UI design. Create, edit, save, and send professional invoices with ease.

## Features

### 🔐 Authentication
- Simple login system with email/password
- Session persistence using localStorage
- Clean Google-style login interface

### 📄 Invoice Management
- **Create Invoices**: Comprehensive form with company and client details
- **Edit Invoices**: Modify existing invoices anytime
- **Invoice Preview**: Real-time preview of how your invoice will look
- **Save & Store**: All invoices are saved locally and accessible anytime
- **Status Tracking**: Mark invoices as pending, paid, or overdue

### 📊 Dashboard
- Overview statistics (total invoices, amounts, paid vs pending)
- Recent invoices list
- Quick action buttons
- Clean, modern interface

### 📧 Email Integration
- Send invoices directly via email
- Customizable email templates
- Professional email formatting

### 📱 PDF Export
- Download invoices as PDF files
- High-quality print-ready format
- Professional layout and styling

### 🎨 UI/UX Features
- **Google Material Design**: Clean, modern interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Preview**: See changes as you type
- **Intuitive Navigation**: Easy-to-use interface
- **Professional Styling**: Clean, business-ready appearance

## Technology Stack

- **React 18**: Modern React with hooks
- **React Router**: Client-side routing
- **jsPDF**: PDF generation
- **html2canvas**: HTML to canvas conversion for PDF
- **Lucide React**: Beautiful icons
- **LocalStorage**: Data persistence
- **CSS3**: Modern styling with Google Material Design principles

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd invoice-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Usage

1. **Login**: Use any valid email and password (minimum 6 characters)
2. **Create Invoice**: Fill in company and client details, add items, and set pricing
3. **Preview**: See how your invoice will look before saving
4. **Save**: Store your invoice for future access
5. **Export**: Download as PDF or send via email
6. **Manage**: View, edit, and track all your invoices from the dashboard

## Project Structure

```
src/
├── components/
│   ├── Login.js              # Authentication component
│   ├── Dashboard.js          # Main dashboard
│   ├── InvoiceGenerator.js   # Invoice creation form
│   ├── InvoicePreview.js     # Invoice preview component
│   ├── InvoiceList.js        # Invoice management list
│   ├── EmailModal.js         # Email sending modal
│   └── Navbar.js             # Navigation component
├── App.js                    # Main application component
├── App.css                   # Application styles
├── index.js                  # Application entry point
└── index.css                 # Global styles
```

## Features in Detail

### Invoice Creation
- **Company Information**: Name, address, email, phone
- **Client Information**: Name, email, address
- **Item Management**: Add, remove, and edit line items
- **Automatic Calculations**: Subtotal, tax, and total calculations
- **Custom Notes**: Additional terms or notes
- **Invoice Numbering**: Automatic sequential numbering

### Invoice Management
- **Search & Filter**: Find invoices by client, number, or status
- **Status Updates**: Mark invoices as paid, pending, or overdue
- **Bulk Actions**: Manage multiple invoices efficiently
- **Export Options**: PDF download and email sending

### Email Integration
- **Customizable Templates**: Pre-filled with invoice details
- **Professional Formatting**: Clean, business-ready emails
- **Easy Sending**: One-click email delivery

### PDF Export
- **High Quality**: Print-ready PDF format
- **Professional Layout**: Clean, business-standard design
- **Automatic Naming**: Files named with invoice number

## Customization

### Styling
The app uses Google Material Design principles. You can customize colors, fonts, and styling by modifying:
- `src/index.css` - Global styles
- `src/App.css` - Application-specific styles
- Individual component styles

### Email Templates
Modify email templates in `src/components/EmailModal.js` to customize the email format and content.

### Invoice Layout
Customize the invoice preview layout in `src/components/InvoicePreview.js` to match your brand or requirements.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Note**: This is a demo application. For production use, consider implementing:
- Backend API integration
- Database storage
- Real email service integration
- User authentication with proper security
- Data backup and recovery
- Advanced security measures 