import { Product, Transaction } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DollarSign, Package, ShoppingBag, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface AdminOverviewProps {
  products: Product[];
  transactions: Transaction[];
}

export function AdminOverview({ products, transactions }: AdminOverviewProps) {
  // Calculate metrics
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalProducts = products.length;
  const lowStockProducts = products.filter((p) => p.stock < 10 && p.stock > 0).length;
  const outOfStockProducts = products.filter((p) => p.stock === 0).length;
  
  // Today's transactions
  const today = new Date();
  const todayTransactions = transactions.filter((t) => {
    const tDate = new Date(t.date);
    return (
      tDate.getDate() === today.getDate() &&
      tDate.getMonth() === today.getMonth() &&
      tDate.getFullYear() === today.getFullYear()
    );
  });
  const todayRevenue = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  
  // Recent transactions
  const recentTransactions = [...transactions].slice(0, 5);
  
  // Top products
  const productSales = new Map<string, { product: Product; quantity: number; revenue: number }>();
  transactions.forEach((t) => {
    t.items.forEach((item) => {
      const existing = productSales.get(item.id);
      if (existing) {
        existing.quantity += item.quantity;
        existing.revenue += item.price * item.quantity;
      } else {
        const product = products.find((p) => p.id === item.id);
        if (product) {
          productSales.set(item.id, {
            product,
            quantity: item.quantity,
            revenue: item.price * item.quantity,
          });
        }
      }
    });
  });
  
  const topProducts = Array.from(productSales.values())
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-lg border-l-4 border-l-green-500 hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              All time
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500 hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Today's Revenue</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">${todayRevenue.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-2">
              {todayTransactions.length} transactions
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-purple-500 hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Products</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Package className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">{totalProducts}</div>
            <p className="text-xs text-gray-500 mt-2">
              Active products
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-orange-500 hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Stock Alerts</CardTitle>
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">{lowStockProducts + outOfStockProducts}</div>
            <p className="text-xs text-orange-600 mt-2">
              {outOfStockProducts} out of stock
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            {recentTransactions.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>No transactions yet</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Cashier</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((transaction) => (
                    <TableRow key={transaction.id} className="hover:bg-gray-50">
                      <TableCell className="font-mono text-xs">
                        {transaction.id}
                      </TableCell>
                      <TableCell className="text-sm">{transaction.cashierName}</TableCell>
                      <TableCell className="text-right font-semibold text-gray-900">
                        ${transaction.total.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            {topProducts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Package className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p>No sales data yet</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Sold</TableHead>
                    <TableHead className="text-right">Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProducts.map((item, index) => (
                    <TableRow key={item.product.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-medium">
                            {index + 1}
                          </span>
                          <span className="text-sm">{item.product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-gray-900">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-gray-900">
                        ${item.revenue.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Stock Alerts */}
      {(lowStockProducts > 0 || outOfStockProducts > 0) && (
        <Card className="shadow-lg border-l-4 border-l-yellow-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              Inventory Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {outOfStockProducts > 0 && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-900">
                    <span className="font-semibold">{outOfStockProducts} products</span> are out of stock
                  </p>
                </div>
              )}
              {lowStockProducts > 0 && (
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-900">
                    <span className="font-semibold">{lowStockProducts} products</span> have low stock (below 10 units)
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
