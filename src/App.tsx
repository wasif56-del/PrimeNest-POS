import { useState, useEffect } from 'react';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  barcode: string;
  sku: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Sale {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  amountPaid: number;
  amountDue: number;
  date: Date;
  paymentMethod: string;
  customerName?: string;
  customerPhone?: string;
}

export interface Purchase {
  id: string;
  supplierName: string;
  items: { productId: string; productName: string; quantity: number; costPrice: number }[];
  total: number;
  amountPaid: number;
  amountDue: number;
  date: Date;
  notes?: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('pos_products');
    const savedCategories = localStorage.getItem('pos_categories');
    const savedSales = localStorage.getItem('pos_sales');
    const savedPurchases = localStorage.getItem('pos_purchases');

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      const defaultProducts: Product[] = [
        {
          id: '1',
          name: 'Wireless Headphones',
          price: 79.99,
          category: 'Electronics',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
          stock: 24,
          barcode: '1234567890123',
          sku: 'WH-001',
        },
        {
          id: '2',
          name: 'Smart Watch',
          price: 199.99,
          category: 'Electronics',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
          stock: 15,
          barcode: '1234567890124',
          sku: 'SW-001',
        },
        {
          id: '3',
          name: 'Coffee Maker',
          price: 89.99,
          category: 'Appliances',
          image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
          stock: 12,
          barcode: '1234567890125',
          sku: 'CM-001',
        },
      ];
      setProducts(defaultProducts);
      localStorage.setItem('pos_products', JSON.stringify(defaultProducts));
    }

    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    } else {
      const defaultCategories: Category[] = [
        { id: '1', name: 'Electronics', description: 'Electronic devices and accessories' },
        { id: '2', name: 'Appliances', description: 'Home and kitchen appliances' },
        { id: '3', name: 'Fitness', description: 'Fitness and sports equipment' },
      ];
      setCategories(defaultCategories);
      localStorage.setItem('pos_categories', JSON.stringify(defaultCategories));
    }

    if (savedSales) {
      const parsed = JSON.parse(savedSales);
      const salesWithDates = parsed.map((s: any) => ({
        ...s,
        date: new Date(s.date),
      }));
      setSales(salesWithDates);
    }

    if (savedPurchases) {
      const parsed = JSON.parse(savedPurchases);
      const purchasesWithDates = parsed.map((p: any) => ({
        ...p,
        date: new Date(p.date),
      }));
      setPurchases(purchasesWithDates);
    }
  }, []);

  const updateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('pos_products', JSON.stringify(newProducts));
  };

  const updateCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    localStorage.setItem('pos_categories', JSON.stringify(newCategories));
  };

  const addSale = (sale: Sale) => {
    const newSales = [sale, ...sales];
    setSales(newSales);
    localStorage.setItem('pos_sales', JSON.stringify(newSales));
  };

  const addPurchase = (purchase: Purchase) => {
    const newPurchases = [purchase, ...purchases];
    setPurchases(newPurchases);
    localStorage.setItem('pos_purchases', JSON.stringify(newPurchases));
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <AdminDashboard
      user={currentUser}
      products={products}
      categories={categories}
      sales={sales}
      purchases={purchases}
      onUpdateProducts={updateProducts}
      onUpdateCategories={updateCategories}
      onAddSale={addSale}
      onAddPurchase={addPurchase}
      onLogout={handleLogout}
    />
  );
}
