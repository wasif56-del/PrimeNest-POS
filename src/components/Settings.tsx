import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import {
  Store,
  Receipt,
  DollarSign,
  Users,
  Database,
  Bell,
  Printer,
  CreditCard,
  Save,
  Download,
  Upload,
  Trash2,
  Plus,
  Pencil,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Alert, AlertDescription } from './ui/alert';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'cashier';
  status: 'active' | 'inactive';
}

export function Settings() {
  // Store Settings
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'My Store',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    phone: '(555) 123-4567',
    email: 'store@example.com',
    website: 'www.mystore.com',
  });

  // Tax Settings
  const [taxSettings, setTaxSettings] = useState({
    taxRate: '10',
    taxName: 'Sales Tax',
    includeTax: true,
  });

  // Receipt Settings
  const [receiptSettings, setReceiptSettings] = useState({
    headerMessage: 'Thank you for shopping with us!',
    footerMessage: 'Please come again',
    showLogo: true,
    showBarcode: false,
    printAutomatically: false,
  });

  // Users Management
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Admin User', email: 'admin@pos.com', role: 'admin', status: 'active' },
    { id: '2', name: 'John Doe', email: 'cashier@pos.com', role: 'cashier', status: 'active' },
  ]);

  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'cashier' as 'admin' | 'cashier',
  });

  // Payment Methods
  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', name: 'Cash', enabled: true },
    { id: '2', name: 'Credit Card', enabled: true },
    { id: '3', name: 'Debit Card', enabled: true },
    { id: '4', name: 'Mobile Payment', enabled: false },
  ]);

  // Notification Settings
  const [notifications, setNotifications] = useState({
    lowStockAlert: true,
    dailyReportEmail: false,
    newSaleNotification: false,
    lowStockThreshold: '10',
  });

  const [saveMessage, setSaveMessage] = useState('');

  const handleSaveStoreSettings = () => {
    localStorage.setItem('pos_store_settings', JSON.stringify(storeSettings));
    setSaveMessage('Store settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveTaxSettings = () => {
    localStorage.setItem('pos_tax_settings', JSON.stringify(taxSettings));
    setSaveMessage('Tax settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveReceiptSettings = () => {
    localStorage.setItem('pos_receipt_settings', JSON.stringify(receiptSettings));
    setSaveMessage('Receipt settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleSaveNotifications = () => {
    localStorage.setItem('pos_notifications', JSON.stringify(notifications));
    setSaveMessage('Notification settings saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleOpenUserDialog = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setUserFormData({
        name: user.name,
        email: user.email,
        password: '',
        role: user.role,
      });
    } else {
      setEditingUser(null);
      setUserFormData({
        name: '',
        email: '',
        password: '',
        role: 'cashier',
      });
    }
    setIsUserDialogOpen(true);
  };

  const handleSaveUser = () => {
    if (!userFormData.name || !userFormData.email) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingUser) {
      setUsers(users.map((u) =>
        u.id === editingUser.id
          ? { ...u, name: userFormData.name, email: userFormData.email, role: userFormData.role }
          : u
      ));
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: userFormData.name,
        email: userFormData.email,
        role: userFormData.role,
        status: 'active',
      };
      setUsers([...users, newUser]);
    }
    setIsUserDialogOpen(false);
    setSaveMessage('User saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeleteUser = (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter((u) => u.id !== id));
      setSaveMessage('User deleted successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers(users.map((u) =>
      u.id === id
        ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' }
        : u
    ));
  };

  const handleTogglePaymentMethod = (id: string) => {
    setPaymentMethods(paymentMethods.map((pm) =>
      pm.id === id ? { ...pm, enabled: !pm.enabled } : pm
    ));
  };

  const handleExportData = () => {
    const data = {
      products: localStorage.getItem('pos_products'),
      categories: localStorage.getItem('pos_categories'),
      transactions: localStorage.getItem('pos_transactions'),
      settings: {
        store: storeSettings,
        tax: taxSettings,
        receipt: receiptSettings,
        notifications: notifications,
      },
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pos-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    setSaveMessage('Data exported successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (confirm('This will overwrite existing data. Continue?')) {
          if (data.products) localStorage.setItem('pos_products', data.products);
          if (data.categories) localStorage.setItem('pos_categories', data.categories);
          if (data.transactions) localStorage.setItem('pos_transactions', data.transactions);
          setSaveMessage('Data imported successfully! Please refresh the page.');
          setTimeout(() => setSaveMessage(''), 5000);
        }
      } catch (error) {
        alert('Invalid backup file!');
      }
    };
    reader.readAsText(file);
  };

  const handleClearAllData = () => {
    if (confirm('⚠️ WARNING: This will delete all data including products, transactions, and settings. This action cannot be undone. Are you sure?')) {
      if (confirm('Are you absolutely sure? This is your last chance to cancel.')) {
        localStorage.clear();
        setSaveMessage('All data cleared! The page will refresh...');
        setTimeout(() => window.location.reload(), 2000);
      }
    }
  };

  return (
    <div className="space-y-6">
      {saveMessage && (
        <Alert className="bg-green-50 border-green-200">
          <Save className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{saveMessage}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="store" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 gap-2">
          <TabsTrigger value="store">
            <Store className="w-4 h-4 mr-2" />
            Store
          </TabsTrigger>
          <TabsTrigger value="tax">
            <DollarSign className="w-4 h-4 mr-2" />
            Tax
          </TabsTrigger>
          <TabsTrigger value="receipt">
            <Receipt className="w-4 h-4 mr-2" />
            Receipt
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="payments">
            <CreditCard className="w-4 h-4 mr-2" />
            Payments
          </TabsTrigger>
          <TabsTrigger value="system">
            <Database className="w-4 h-4 mr-2" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Store Settings */}
        <TabsContent value="store">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                Store Information
              </CardTitle>
              <CardDescription>Configure your store details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name *</Label>
                  <Input
                    id="storeName"
                    value={storeSettings.storeName}
                    onChange={(e) => setStoreSettings({ ...storeSettings, storeName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={storeSettings.phone}
                    onChange={(e) => setStoreSettings({ ...storeSettings, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={storeSettings.address}
                    onChange={(e) => setStoreSettings({ ...storeSettings, address: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={storeSettings.city}
                    onChange={(e) => setStoreSettings({ ...storeSettings, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={storeSettings.state}
                    onChange={(e) => setStoreSettings({ ...storeSettings, state: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zipCode">Zip Code</Label>
                  <Input
                    id="zipCode"
                    value={storeSettings.zipCode}
                    onChange={(e) => setStoreSettings({ ...storeSettings, zipCode: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={storeSettings.email}
                    onChange={(e) => setStoreSettings({ ...storeSettings, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={storeSettings.website}
                    onChange={(e) => setStoreSettings({ ...storeSettings, website: e.target.value })}
                  />
                </div>
              </div>
              <Button onClick={handleSaveStoreSettings} className="w-full md:w-auto">
                <Save className="w-4 h-4 mr-2" />
                Save Store Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tax Settings */}
        <TabsContent value="tax">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Tax Configuration
              </CardTitle>
              <CardDescription>Set up tax rates and preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="taxName">Tax Name</Label>
                  <Input
                    id="taxName"
                    value={taxSettings.taxName}
                    onChange={(e) => setTaxSettings({ ...taxSettings, taxName: e.target.value })}
                    placeholder="e.g., Sales Tax, VAT"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    step="0.01"
                    value={taxSettings.taxRate}
                    onChange={(e) => setTaxSettings({ ...taxSettings, taxRate: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label htmlFor="includeTax" className="text-base">Include tax in product prices</Label>
                  <p className="text-sm text-gray-500 mt-1">Tax will be included in displayed prices</p>
                </div>
                <Switch
                  id="includeTax"
                  checked={taxSettings.includeTax}
                  onCheckedChange={(checked) => setTaxSettings({ ...taxSettings, includeTax: checked })}
                />
              </div>
              <Button onClick={handleSaveTaxSettings} className="w-full md:w-auto">
                <Save className="w-4 h-4 mr-2" />
                Save Tax Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Receipt Settings */}
        <TabsContent value="receipt">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Receipt className="w-5 h-5" />
                Receipt Configuration
              </CardTitle>
              <CardDescription>Customize receipt appearance and content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="headerMessage">Header Message</Label>
                <Textarea
                  id="headerMessage"
                  value={receiptSettings.headerMessage}
                  onChange={(e) => setReceiptSettings({ ...receiptSettings, headerMessage: e.target.value })}
                  placeholder="Message displayed at the top of receipt"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="footerMessage">Footer Message</Label>
                <Textarea
                  id="footerMessage"
                  value={receiptSettings.footerMessage}
                  onChange={(e) => setReceiptSettings({ ...receiptSettings, footerMessage: e.target.value })}
                  placeholder="Message displayed at the bottom of receipt"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <Label htmlFor="showLogo">Show store logo on receipt</Label>
                  <Switch
                    id="showLogo"
                    checked={receiptSettings.showLogo}
                    onCheckedChange={(checked) => setReceiptSettings({ ...receiptSettings, showLogo: checked })}
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <Label htmlFor="showBarcode">Show transaction barcode</Label>
                  <Switch
                    id="showBarcode"
                    checked={receiptSettings.showBarcode}
                    onCheckedChange={(checked) => setReceiptSettings({ ...receiptSettings, showBarcode: checked })}
                  />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <Label htmlFor="printAuto">Print receipt automatically</Label>
                  <Switch
                    id="printAuto"
                    checked={receiptSettings.printAutomatically}
                    onCheckedChange={(checked) => setReceiptSettings({ ...receiptSettings, printAutomatically: checked })}
                  />
                </div>
              </div>
              <Button onClick={handleSaveReceiptSettings} className="w-full md:w-auto">
                <Save className="w-4 h-4 mr-2" />
                Save Receipt Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Management */}
        <TabsContent value="users">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    User Management
                  </CardTitle>
                  <CardDescription>Manage cashiers and admin users</CardDescription>
                </div>
                <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={() => handleOpenUserDialog()}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add User
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
                      <DialogDescription>
                        {editingUser ? 'Update user information' : 'Create a new user account'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="userName">Full Name *</Label>
                        <Input
                          id="userName"
                          value={userFormData.name}
                          onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="userEmail">Email *</Label>
                        <Input
                          id="userEmail"
                          type="email"
                          value={userFormData.email}
                          onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="userPassword">Password {!editingUser && '*'}</Label>
                        <Input
                          id="userPassword"
                          type="password"
                          value={userFormData.password}
                          onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                          placeholder={editingUser ? 'Leave blank to keep current' : 'Enter password'}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="userRole">Role *</Label>
                        <select
                          id="userRole"
                          value={userFormData.role}
                          onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value as 'admin' | 'cashier' })}
                          className="w-full h-10 px-3 border border-gray-300 rounded-md"
                        >
                          <option value="cashier">Cashier</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsUserDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleSaveUser}>Save User</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin'
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {user.role}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={user.status === 'active'}
                          onCheckedChange={() => handleToggleUserStatus(user.id)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleOpenUserDialog(user)}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Methods */}
        <TabsContent value="payments">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Methods
              </CardTitle>
              <CardDescription>Enable or disable payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((method) => (
                <div key={method.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-gray-600" />
                    <span className="font-medium">{method.name}</span>
                  </div>
                  <Switch
                    checked={method.enabled}
                    onCheckedChange={() => handleTogglePaymentMethod(method.id)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-lg mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
              <CardDescription>Configure system notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label htmlFor="lowStockAlert" className="text-base">Low stock alerts</Label>
                  <p className="text-sm text-gray-500 mt-1">Get notified when products are running low</p>
                </div>
                <Switch
                  id="lowStockAlert"
                  checked={notifications.lowStockAlert}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, lowStockAlert: checked })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="threshold">Low stock threshold</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={notifications.lowStockThreshold}
                  onChange={(e) => setNotifications({ ...notifications, lowStockThreshold: e.target.value })}
                  className="max-w-xs"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label htmlFor="dailyReport" className="text-base">Daily sales report</Label>
                  <p className="text-sm text-gray-500 mt-1">Receive daily sales summary via email</p>
                </div>
                <Switch
                  id="dailyReport"
                  checked={notifications.dailyReportEmail}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, dailyReportEmail: checked })}
                />
              </div>
              <Button onClick={handleSaveNotifications} className="w-full md:w-auto">
                <Save className="w-4 h-4 mr-2" />
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                Data Management
              </CardTitle>
              <CardDescription>Backup, restore, and manage system data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                  <Download className="w-8 h-8 text-blue-600 mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Export Data</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Download all your data including products, transactions, and settings
                  </p>
                  <Button onClick={handleExportData} variant="outline" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                </div>

                <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                  <Upload className="w-8 h-8 text-green-600 mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">Import Data</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Restore data from a previous backup file
                  </p>
                  <label htmlFor="import-file" className="block">
                    <input
                      id="import-file"
                      type="file"
                      accept=".json"
                      onChange={handleImportData}
                      className="hidden"
                    />
                    <Button variant="outline" className="w-full" asChild>
                      <span>
                        <Upload className="w-4 h-4 mr-2" />
                        Import Data
                      </span>
                    </Button>
                  </label>
                </div>
              </div>

              <Alert className="bg-red-50 border-red-200">
                <AlertDescription className="text-red-900">
                  <div className="flex items-start gap-3">
                    <Trash2 className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-2">Danger Zone</p>
                      <p className="text-sm mb-4">
                        Clear all data from the system. This action cannot be undone and will delete all products, transactions, categories, and settings.
                      </p>
                      <Button
                        onClick={handleClearAllData}
                        variant="destructive"
                        size="sm"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear All Data
                      </Button>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card className="shadow-lg mt-6">
            <CardHeader>
              <CardTitle>System Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Version</p>
                  <p className="font-semibold text-gray-900">1.0.0</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Last Backup</p>
                  <p className="font-semibold text-gray-900">Never</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Total Products</p>
                  <p className="font-semibold text-gray-900">
                    {JSON.parse(localStorage.getItem('pos_products') || '[]').length}
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">Total Transactions</p>
                  <p className="font-semibold text-gray-900">
                    {JSON.parse(localStorage.getItem('pos_transactions') || '[]').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
