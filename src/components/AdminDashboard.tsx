import { useState } from 'react';
import { User, Product, Category, Sale, Purchase } from '../App';
import { AdminHeader } from './AdminHeader';
import { Sidebar } from './Sidebar';
import { DashboardOverview } from './DashboardOverview';
import { POSTerminal } from './POSTerminal';
import { AddProduct } from './AddProduct';
import { ProductList } from './ProductList';
import { UpdatePrice } from './UpdatePrice';
import { CategoryManagement } from './CategoryManagement';
import { AddSale } from './AddSale';
import { SalesList } from './SalesList';
import { AddPurchase } from './AddPurchase';
import { PurchasesList } from './PurchasesList';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  FolderTree,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  products: Product[];
  categories: Category[];
  sales: Sale[];
  purchases: Purchase[];
  onUpdateProducts: (products: Product[]) => void;
  onUpdateCategories: (categories: Category[]) => void;
  onAddSale: (sale: Sale) => void;
  onAddPurchase: (purchase: Purchase) => void;
  onLogout: () => void;
}

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pos', label: 'POS', icon: ShoppingCart },
  { id: 'products', label: 'Products', icon: Package, hasSubmenu: true },
  { id: 'categories', label: 'Categories', icon: FolderTree },
  { id: 'sales', label: 'Sales', icon: ShoppingBag, hasSubmenu: true },
  { id: 'purchases', label: 'Purchases', icon: TrendingUp, hasSubmenu: true },
];

export function AdminDashboard({
  user,
  products,
  categories,
  sales,
  purchases,
  onUpdateProducts,
  onUpdateCategories,
  onAddSale,
  onAddPurchase,
  onLogout,
}: AdminDashboardProps) {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <DashboardOverview products={products} sales={sales} purchases={purchases} />;
      case 'pos':
        return (
          <POSTerminal
            products={products}
            onUpdateProducts={onUpdateProducts}
            onAddSale={onAddSale}
          />
        );
      case 'products-add':
        return (
          <AddProduct
            products={products}
            categories={categories}
            onUpdateProducts={onUpdateProducts}
          />
        );
      case 'products-list':
        return (
          <ProductList
            products={products}
            categories={categories}
            onUpdateProducts={onUpdateProducts}
          />
        );
      case 'products-price':
        return <UpdatePrice products={products} onUpdateProducts={onUpdateProducts} />;
      case 'categories':
        return (
          <CategoryManagement categories={categories} onUpdateCategories={onUpdateCategories} />
        );
      case 'sales-add':
        return (
          <AddSale
            products={products}
            onUpdateProducts={onUpdateProducts}
            onAddSale={onAddSale}
          />
        );
      case 'sales-list':
        return <SalesList sales={sales} />;
      case 'purchases-add':
        return (
          <AddPurchase
            products={products}
            onUpdateProducts={onUpdateProducts}
            onAddPurchase={onAddPurchase}
          />
        );
      case 'purchases-list':
        return <PurchasesList purchases={purchases} />;
      default:
        return <DashboardOverview products={products} sales={sales} purchases={purchases} />;
    }
  };

  const getPageTitle = () => {
    const titles: { [key: string]: string } = {
      dashboard: 'Dashboard Overview',
      pos: 'POS Terminal',
      'products-add': 'Add Product',
      'products-list': 'Product List',
      'products-price': 'Update Prices',
      categories: 'Categories',
      'sales-add': 'Add Sale',
      'sales-list': 'Sales List',
      'purchases-add': 'Add Purchase',
      'purchases-list': 'Purchases List',
    };
    return titles[activeMenu] || 'Dashboard';
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar menuItems={MENU_ITEMS} activeMenu={activeMenu} onMenuChange={setActiveMenu} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader user={user} onLogout={onLogout} />

        <main className="flex-1 container mx-auto p-6">
          <div className="mb-6">
            <h2 className="text-2xl text-gray-900 mb-1 font-bold">{getPageTitle()}</h2>
          </div>

          {renderContent()}
        </main>
      </div>
    </div>
  );
}
