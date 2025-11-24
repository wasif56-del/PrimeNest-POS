import { Transaction } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { DollarSign, ShoppingBag, Receipt, TrendingUp } from 'lucide-react';

interface DailySalesSummaryProps {
  transactions: Transaction[];
  showAll?: boolean;
}

export function DailySalesSummary({ transactions, showAll = false }: DailySalesSummaryProps) {
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalItems = transactions.reduce(
    (sum, t) => sum + t.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );
  const averageTransaction = transactions.length > 0 ? totalRevenue / transactions.length : 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-lg border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Revenue</CardTitle>
            <div className="p-2 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-2">
              {showAll ? 'All time' : 'Today'}
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Transactions</CardTitle>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Receipt className="h-5 w-5 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">{transactions.length}</div>
            <p className="text-xs text-gray-500 mt-2">
              Total completed
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Items Sold</CardTitle>
            <div className="p-2 bg-purple-100 rounded-lg">
              <ShoppingBag className="h-5 w-5 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">{totalItems}</div>
            <p className="text-xs text-gray-500 mt-2">
              Total units
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg Transaction</CardTitle>
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-gray-900">${averageTransaction.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-2">
              Per transaction
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>
            {showAll ? 'All Transactions' : "Today's Transactions"}
          </CardTitle>
          <CardDescription>
            {showAll 
              ? 'Complete transaction history'
              : new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          {transactions.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Receipt className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-gray-500 font-medium mb-1">No transactions yet</p>
              <p className="text-sm text-gray-400">
                {showAll ? 'Start making sales' : 'No sales recorded today'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id} className="hover:bg-blue-50">
                      <TableCell className="font-mono text-sm font-medium">
                        {transaction.id}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        <div>
                          <p>{new Date(transaction.date).toLocaleDateString()}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(transaction.date).toLocaleTimeString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        <span className="inline-flex items-center px-2 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium">
                          {transaction.items.reduce((sum, item) => sum + item.quantity, 0)} items
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          transaction.paymentMethod === 'Cash'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {transaction.paymentMethod}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-gray-900 font-semibold">
                          ${transaction.total.toFixed(2)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
