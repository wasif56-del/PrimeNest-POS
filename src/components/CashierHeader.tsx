import { User } from '../App';
import { Store, LogOut, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { useState, useEffect } from 'react';

interface CashierHeaderProps {
  user: User;
  onLogout: () => void;
}

export function CashierHeader({ user, onLogout }: CashierHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-2.5 rounded-xl shadow-lg">
              <Store className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 text-lg">Point of Sale</h1>
              <p className="text-sm text-gray-500">Sales Terminal</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Current Time */}
            <div className="hidden md:flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">
                {currentTime.toLocaleTimeString()}
              </span>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-500">Cashier</p>
                <p className="text-gray-900 font-medium">{user.name}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-medium">{user.name.charAt(0)}</span>
              </div>
            </div>

            <Button variant="outline" size="sm" onClick={onLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}