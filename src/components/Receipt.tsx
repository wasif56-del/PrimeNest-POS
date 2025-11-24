import { Transaction } from '../App';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Printer, Download, CheckCircle2 } from 'lucide-react';

interface ReceiptProps {
  transaction: Transaction;
}

export function Receipt({ transaction }: ReceiptProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const receiptContent = `
POINT OF SALE SYSTEM
Store Name - 123 Main Street
Phone: (555) 123-4567

${'-'.repeat(40)}
RECEIPT
${'-'.repeat(40)}

Transaction ID: ${transaction.id}
Date: ${transaction.date.toLocaleDateString()}
Time: ${transaction.date.toLocaleTimeString()}
Cashier: ${transaction.cashierName}

${'-'.repeat(40)}
ITEMS
${'-'.repeat(40)}

${transaction.items.map(item => `
${item.name}
${item.quantity} x $${item.price.toFixed(2)} = $${(item.price * item.quantity).toFixed(2)}
`).join('')}

${'-'.repeat(40)}
SUMMARY
${'-'.repeat(40)}

Subtotal:        $${transaction.subtotal.toFixed(2)}
Tax (10%):       $${transaction.tax.toFixed(2)}
TOTAL:           $${transaction.total.toFixed(2)}

Payment Method: ${transaction.paymentMethod}

${'-'.repeat(40)}
Thank you for your purchase!
Please come again
${'-'.repeat(40)}
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${transaction.id}.txt`;
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="receipt-content bg-white rounded-lg border-2 border-dashed border-gray-300 p-6">
        {/* Header */}
        <div className="text-center mb-6 pb-4 border-b-2 border-gray-200">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl text-gray-900 mb-1">Store Name</h2>
          <p className="text-sm text-gray-600">123 Main Street</p>
          <p className="text-sm text-gray-600">Phone: (555) 123-4567</p>
          <p className="text-sm text-gray-600">www.yourstore.com</p>
        </div>

        {/* Transaction Details */}
        <div className="mb-6 pb-4 border-b border-gray-200">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="text-gray-600">Transaction ID:</div>
            <div className="text-gray-900 font-mono text-right">{transaction.id}</div>
            
            <div className="text-gray-600">Date:</div>
            <div className="text-gray-900 text-right">{transaction.date.toLocaleDateString()}</div>
            
            <div className="text-gray-600">Time:</div>
            <div className="text-gray-900 text-right">{transaction.date.toLocaleTimeString()}</div>
            
            <div className="text-gray-600">Cashier:</div>
            <div className="text-gray-900 text-right">{transaction.cashierName}</div>
          </div>
        </div>

        {/* Items */}
        <div className="mb-6 pb-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Items Purchased</h3>
          <div className="space-y-3">
            {transaction.items.map((item) => (
              <div key={item.id}>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-gray-900 font-medium">{item.name}</span>
                  <span className="text-gray-900 font-semibold ml-2">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
                <div className="text-sm text-gray-600 pl-2">
                  {item.quantity} × ${item.price.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-900">
            <span>Subtotal:</span>
            <span className="font-medium">${transaction.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-900">
            <span>Tax (10%):</span>
            <span className="font-medium">${transaction.tax.toFixed(2)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg">
            <span className="font-semibold text-gray-900">Total:</span>
            <span className="font-bold text-blue-600">${transaction.total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Payment Method:</span>
            <span className="text-gray-900 font-medium">{transaction.paymentMethod}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-4 border-t-2 border-gray-200">
          <p className="text-gray-900 font-medium mb-1">Thank you for your purchase!</p>
          <p className="text-sm text-gray-600">Please come again</p>
          <p className="text-xs text-gray-500 mt-3">Have a great day!</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button onClick={handlePrint} variant="outline" className="h-12">
          <Printer className="w-4 h-4 mr-2" />
          Print Receipt
        </Button>
        <Button onClick={handleDownload} variant="outline" className="h-12">
          <Download className="w-4 h-4 mr-2" />
          Download
        </Button>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .receipt-content, .receipt-content * {
            visibility: visible;
          }
          .receipt-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
          }
        }
      `}</style>
    </div>
  );
}
