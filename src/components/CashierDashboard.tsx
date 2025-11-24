import { useState } from 'react';
import { User, Product, Transaction } from '../App';
import { CashierHeader } from './CashierHeader';
import { ProductGrid } from './ProductGrid';
import { Cart } from './Cart';
import { BarcodeScanner } from './BarcodeScanner';
import { Receipt } from './Receipt';
import { Sidebar } from './Sidebar';
import { DailySalesSummary } from './DailySalesSummary';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { CartItem } from '../App';
import { ShoppingCart, Scan, BarChart3, Receipt as ReceiptIcon, CheckCircle2 } from 'lucide-react';

interface CashierDashboardProps {
  user: User;
  products: Product[];
  transactions: Transaction[];
  onAddTransaction: (transaction: Transaction) => void;
  onUpdateProducts: (products: Product[]) => void;
  onLogout: () => void;
}

const CASHIER_MENU = [
  { id: 'sales', label: 'Point of Sale', icon: ShoppingCart },
  { id: 'scanner', label: 'Barcode Scanner', icon: Scan },
  { id: 'daily-sales', label: "Today's Sales", icon: BarChart3 },
  { id: 'transactions', label: 'My Transactions', icon: ReceiptIcon },
];

export function CashierDashboard({
  user,
  products,
  transactions,
  onAddTransaction,
  onUpdateProducts,
  onLogout,
}: CashierDashboardProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [activeMenu, setActiveMenu] = useState('sales');

  // Filter transactions for current cashier
  const myTransactions = transactions.filter(t => t.cashierId === user.id);

  // Get today's transactions
  const today = new Date();
  const todayTransactions = myTransactions.filter((t) => {
    const tDate = new Date(t.date);
    return (
      tDate.getDate() === today.getDate() &&
      tDate.getMonth() === today.getMonth() &&
      tDate.getFullYear() === today.getFullYear()
    );
  });

  const addToCart = (product: Product) => {
    if (product.stock === 0) {
      alert('⚠️ Product out of stock!');
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          alert('⚠️ Not enough stock available!');
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    const product = products.find((p) => p.id === id);
    if (product && quantity > product.stock) {
      alert('⚠️ Not enough stock available!');
      return;
    }

    if (quantity === 0) {
      setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    if (cart.length > 0 && !confirm('Are you sure you want to clear the cart?')) {
      return;
    }
    setCart([]);
  };

  const completeTransaction = (paymentMethod: string) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    const transaction: Transaction = {
      id: `TXN-${Date.now()}`,
      items: [...cart],
      subtotal,
      tax,
      total,
      date: new Date(),
      paymentMethod,
      cashierId: user.id,
      cashierName: user.name,
    };

    // Update product stock
    const updatedProducts = products.map((product) => {
      const cartItem = cart.find((item) => item.id === product.id);
      if (cartItem) {
        return {
          ...product,
          stock: product.stock - cartItem.quantity,
        };
      }
      return product;
    });

    onUpdateProducts(updatedProducts);
    onAddTransaction(transaction);
    setCurrentTransaction(transaction);
    setShowReceipt(true);
    clearCart();
  };

  const handleBarcodeScanned = (barcode: string) => {
    const product = products.find((p) => p.barcode === barcode);
    if (product) {
      addToCart(product);
    } else {
      alert('Product not found!');
    }
  };

  const renderContent = () => {
    switch (activeMenu) {
      case 'sales':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ProductGrid products={products} onAddToCart={addToCart} />
            </div>
            <div>
              <Cart
                items={cart}
                onUpdateQuantity={updateQuantity}
                onClear={clearCart}
                onComplete={completeTransaction}
              />
            </div>
          </div>
        );
      case 'scanner':
        return <BarcodeScanner onScan={handleBarcodeScanned} />;
      case 'daily-sales':
        return <DailySalesSummary transactions={todayTransactions} />;
      case 'transactions':
        return <DailySalesSummary transactions={myTransactions} showAll />;
      default:
        return null;
    }
  };

  const getPageTitle = () => {
    const titles = {
      sales: 'Point of Sale',
      scanner: 'Barcode Scanner',
      'daily-sales': "Today's Sales",
      transactions: 'My Transactions',
    };
    return titles[activeMenu as keyof typeof titles] || 'Dashboard';
  };

  const getPageDescription = () => {
    const descriptions = {
      sales: 'Browse products and process sales',
      scanner: 'Scan products using barcode scanner',
      'daily-sales': 'View today\'s sales summary',
      transactions: 'View all your transactions',
    };
    return descriptions[activeMenu as keyof typeof descriptions] || '';
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar
        menuItems={CASHIER_MENU}
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        userRole="cashier"
      />
      
      <div className="flex-1 flex flex-col">
        <CashierHeader user={user} onLogout={onLogout} />
        
        <main className="flex-1 container mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl text-gray-900 mb-1">{getPageTitle()}</h2>
            <p className="text-gray-600">{getPageDescription()}</p>
          </div>

          {renderContent()}
        </main>
      </div>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              Transaction Complete
            </DialogTitle>
          </DialogHeader>
          {currentTransaction && <Receipt transaction={currentTransaction} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}