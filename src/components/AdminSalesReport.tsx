import { useState } from 'react';
import { Transaction, Product } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DollarSign, ShoppingBag, TrendingUp, Receipt, Download, Calendar } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface AdminSalesReportProps {
  transactions: Transaction[];
  products: Product[];
}

export function AdminSalesReport({ transactions, products }: AdminSalesReportProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Calculate today's transactions
  const todayTransactions = transactions.filter((t) => {
    const tDate = new Date(t.date);
    return (
      tDate.getDate() === selectedDate.getDate() &&
      tDate.getMonth() === selectedDate.getMonth() &&
      tDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  // Calculate metrics
  const todayRevenue = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  const todayCount = todayTransactions.length;
  const todayItems = todayTransactions.reduce(
    (sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );
  const todayAverage = todayCount > 0 ? todayRevenue / todayCount : 0;

  // All time metrics
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalTransactions = transactions.length;

  // Top selling products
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
    .slice(0, 10);

  const handleExportReport = () => {
    const csvContent = [
      ['Transaction ID', 'Date', 'Cashier', 'Items', 'Payment Method', 'Subtotal', 'Tax', 'Total'],
      ...todayTransactions.map((t) => [
        t.id,
        t.date.toLocaleString(),
        t.cashierName,
        t.items.reduce((sum, item) => sum + item.quantity, 0).toString(),
        t.paymentMethod,
        t.subtotal.toFixed(2),
        t.tax.toFixed(2),
        t.total.toFixed(2),
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-${selectedDate.toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <input
            type="date"
            value={selectedDate.toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(new Date(e.target.value))}
            className="border border-gray-300 rounded-lg px-3 py-2"
          />
        </div>
        <Button onClick={handleExportReport}>
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">Today's Report</TabsTrigger>
          <TabsTrigger value="overall">Overall Stats</TabsTrigger>
          <TabsTrigger value="products">Top Products</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Today's Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">${todayRevenue.toFixed(2)}</div>
                <p className="text-xs text-gray-500 mt-1">From {todayCount} transactions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Transactions</CardTitle>
                <Receipt className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">{todayCount}</div>
                <p className="text-xs text-gray-500 mt-1">Today</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Items Sold</CardTitle>
                <ShoppingBag className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">{todayItems}</div>
                <p className="text-xs text-gray-500 mt-1">Total units</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Avg Transaction</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">${todayAverage.toFixed(2)}</div>
                <p className="text-xs text-gray-500 mt-1">Per transaction</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Today's Transactions</CardTitle>
              <CardDescription>
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {todayTransactions.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Receipt className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No transactions for this date</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Cashier</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {todayTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                        <TableCell className="text-gray-600">
                          {new Date(transaction.date).toLocaleTimeString()}
                        </TableCell>
                        <TableCell className="text-gray-600">{transaction.cashierName}</TableCell>
                        <TableCell className="text-gray-600">
                          {transaction.items.reduce((sum, item) => sum + item.quantity, 0)} items
                        </TableCell>
                        <TableCell className="text-gray-600">{transaction.paymentMethod}</TableCell>
                        <TableCell className="text-right text-gray-900">
                          ${transaction.total.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overall" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Total Revenue (All Time)</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">${totalRevenue.toFixed(2)}</div>
                <p className="text-xs text-gray-500 mt-1">From all transactions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm">Total Transactions</CardTitle>
                <Receipt className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-gray-900">{totalTransactions}</div>
                <p className="text-xs text-gray-500 mt-1">All time</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>All Transactions</CardTitle>
              <CardDescription>Complete transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Receipt className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No transactions yet</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Cashier</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono text-sm">{transaction.id}</TableCell>
                        <TableCell className="text-gray-600">
                          {new Date(transaction.date).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-gray-600">{transaction.cashierName}</TableCell>
                        <TableCell className="text-gray-600">
                          {transaction.items.reduce((sum, item) => sum + item.quantity, 0)} items
                        </TableCell>
                        <TableCell className="text-gray-600">{transaction.paymentMethod}</TableCell>
                        <TableCell className="text-right text-gray-900">
                          ${transaction.total.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products">
          <Card>
            <CardHeader>
              <CardTitle>Top Selling Products</CardTitle>
              <CardDescription>Best performing products by revenue</CardDescription>
            </CardHeader>
            <CardContent>
              {topProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>No sales data available</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Units Sold</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProducts.map((item, index) => (
                      <TableRow key={item.product.id}>
                        <TableCell className="text-gray-900">#{index + 1}</TableCell>
                        <TableCell className="text-gray-900">{item.product.name}</TableCell>
                        <TableCell className="text-gray-600">{item.product.category}</TableCell>
                        <TableCell className="text-right text-gray-900">{item.quantity}</TableCell>
                        <TableCell className="text-right text-gray-900">
                          ${item.revenue.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
