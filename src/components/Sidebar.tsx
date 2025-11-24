import { useState } from 'react';
import { LucideIcon, ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  hasSubmenu?: boolean;
}

interface SidebarProps {
  menuItems: MenuItem[];
  activeMenu: string;
  onMenuChange: (menuId: string) => void;
}

const SUBMENU_ITEMS: { [key: string]: { id: string; label: string }[] } = {
  products: [
    { id: 'products-add', label: 'Add Product' },
    { id: 'products-list', label: 'Product List' },
    { id: 'products-price', label: 'Update Price' },
  ],
  sales: [
    { id: 'sales-add', label: 'Add Sale' },
    { id: 'sales-list', label: 'Sales List' },
  ],
  purchases: [
    { id: 'purchases-add', label: 'Add Purchase' },
    { id: 'purchases-list', label: 'Purchases List' },
  ],
};

export function Sidebar({ menuItems, activeMenu, onMenuChange }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['products', 'sales', 'purchases']);

  const toggleSubmenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId) ? prev.filter((id) => id !== menuId) : [...prev, menuId]
    );
  };

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-indigo-600 to-indigo-800 shadow-2xl flex flex-col">
      <div className="p-6 border-b border-white/10">
        <h2 className="text-white text-lg font-semibold">Admin Panel</h2>
        <p className="text-white/70 text-sm mt-1">Management Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.id || activeMenu.startsWith(item.id + '-');
          const isExpanded = expandedMenus.includes(item.id);
          const hasSubmenu = item.hasSubmenu && SUBMENU_ITEMS[item.id];

          return (
            <div key={item.id}>
              <button
                onClick={() => {
                  if (hasSubmenu) {
                    toggleSubmenu(item.id);
                  } else {
                    onMenuChange(item.id);
                  }
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left group',
                  isActive
                    ? 'bg-indigo-500 text-white shadow-lg'
                    : 'text-white/80 hover:bg-indigo-700'
                )}
              >
                <Icon
                  className={cn(
                    'w-5 h-5 flex-shrink-0',
                    isActive ? 'text-white' : 'text-white/70'
                  )}
                />
                <span className="font-medium flex-1">{item.label}</span>
                {hasSubmenu && (
                  <div className="ml-auto">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                )}
              </button>

              {hasSubmenu && isExpanded && (
                <div className="ml-4 mt-1 space-y-1">
                  {SUBMENU_ITEMS[item.id].map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => onMenuChange(subItem.id)}
                      className={cn(
                        'w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all text-left',
                        activeMenu === subItem.id
                          ? 'bg-indigo-500 text-white'
                          : 'text-white/70 hover:bg-indigo-700 hover:text-white'
                      )}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
                      {subItem.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="text-white/50 text-xs text-center">
          <p>© 2025 POS System</p>
          <p className="mt-1">Version 1.0.0</p>
        </div>
      </div>
    </aside>
  );
}
