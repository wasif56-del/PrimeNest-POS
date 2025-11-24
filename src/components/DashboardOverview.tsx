import { Product, Sale, Purchase } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DollarSign, ShoppingBag, TrendingUp, AlertCircle, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardOverviewProps {
  products: Product[];
  sales: Sale[];
  purchases: Purchase[];
}

export function DashboardOverview({ products, sales, purchases }: DashboardOverviewProps) {
  // Calculate total sales
  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  
  // Calculate sales payment due
  const salesPaymentDue = sales.reduce((sum, sale) => sum + sale.amountDue, 0);
  
  // Calculate purchase payment due
  const purchasePaymentDue = purchases.reduce((sum, purchase) => sum + purchase.amountDue, 0);
  
  // Calculate total purchases
  const totalPurchases = purchases.reduce((sum, purchase) => sum + purchase.total, 0);

  // Get last 7 days sales data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  const salesByDay = last7Days.map((date) => {
    const dayStart = new Date(date.setHours(0, 0, 0, 0));
    const dayEnd = new Date(date.setHours(23, 59, 59, 999));
    
    const daySales = sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      return saleDate >= dayStart && saleDate <= dayEnd;
    });

    const totalAmount = daySales.reduce((sum, sale) => sum + sale.total, 0);

    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sales: totalAmount,
      count: daySales.length,
    };
  });

  // Category-wise sales
  const categorySales: { [key: string]: number } = {};
  sales.forEach((sale) => {
    sale.items.forEach((item) => {
      if (!categorySales[item.category]) {
        categorySales[item.category] = 0;
      }
      categorySales[item.category] += item.price * item.quantity;
    });
  });

  const categoryData = Object.entries(categorySales).map(([name, value]) => ({
    name,
    value: Math.round(value),
  }));

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-lg border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Sales</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900 font-bold">${totalSales.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-2">{sales.length} transactions</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Sales Payment Due</CardTitle>
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900 font-bold">${salesPaymentDue.toFixed(2)}</div>
            <p className="text-xs text-red-600 mt-2">Pending payments</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Purchase Payment Due</CardTitle>
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingDown className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900 font-bold">${purchasePaymentDue.toFixed(2)}</div>
            <p className="text-xs text-orange-600 mt-2">To suppliers</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Purchases</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900 font-bold">${totalPurchases.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-2">{purchases.length} purchase orders</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend Chart */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sales Trend (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesByDay}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                  labelStyle={{ color: '#000' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Sales Chart */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value: number) => `$${value.toFixed(2)}`}
                    labelStyle={{ color: '#000' }}
                  />
                  <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                <p>No sales data available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Sales */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Recent Sales
            </CardTitle>
          </CardHeader>
          <CardContent>
            {sales.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No sales yet</p>
            ) : (
              <div className="space-y-3">
                {sales.slice(0, 5).map((sale) => (
                  <div
                    key={sale.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">{sale.id}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(sale.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        ${sale.total.toFixed(2)}
                      </p>
                      {sale.amountDue > 0 && (
                        <p className="text-xs text-red-600">Due: ${sale.amountDue.toFixed(2)}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Purchases */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Recent Purchases
            </CardTitle>
          </CardHeader>
          <CardContent>
            {purchases.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No purchases yet</p>
            ) : (
              <div className="space-y-3">
                {purchases.slice(0, 5).map((purchase) => (
                  <div
                    key={purchase.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">{purchase.supplierName}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(purchase.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        ${purchase.total.toFixed(2)}
                      </p>
                      {purchase.amountDue > 0 && (
                        <p className="text-xs text-orange-600">
                          Due: ${purchase.amountDue.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
