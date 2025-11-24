import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Store, Eye, EyeOff } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface LoginProps {
  onLogin: (user: User) => void;
}

const DEMO_USER = {
  id: '1',
  name: 'Admin User',
  email: 'admin@pos.com',
  password: 'admin123',
};

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      onLogin({
        id: DEMO_USER.id,
        name: DEMO_USER.name,
        email: DEMO_USER.email,
      });
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  const quickLogin = () => {
    setEmail(DEMO_USER.email);
    setPassword(DEMO_USER.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-2xl shadow-2xl">
              <Store className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-white text-3xl mb-2">Point of Sale System</h1>
          <p className="text-blue-200">Professional Retail Management</p>
        </div>

        <Card className="shadow-2xl border-0">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-center text-2xl">Admin Login</CardTitle>
            <CardDescription className="text-center">
              Sign in to access the POS system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button type="submit" className="w-full h-11 text-base">
                Sign In
              </Button>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center mb-3">Quick Login (Demo)</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={quickLogin}
                  className="w-full"
                >
                  Use Demo Credentials
                </Button>
                <p className="text-xs text-gray-500 text-center mt-2">
                  Email: admin@pos.com | Password: admin123
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-blue-100 text-sm mt-6">
          © 2025 Point of Sale System. All rights reserved.
        </p>
      </div>
    </div>
  );
}
