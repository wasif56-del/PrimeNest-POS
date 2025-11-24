import { Sale } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface SalesListProps {
  sales: Sale[];
}

export function SalesList({ sales }: SalesListProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>All Sales ({sales.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {sales.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No sales recorded yet</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sale ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.map((sale) => (
                <TableRow key={sale.id}>
                  <TableCell className="font-mono text-sm">{sale.id}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(sale.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm">
                    {sale.customerName || 'Walk-in Customer'}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {sale.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold">${sale.total.toFixed(2)}</TableCell>
                  <TableCell className="text-green-600">${sale.amountPaid.toFixed(2)}</TableCell>
                  <TableCell>
                    {sale.amountDue > 0 ? (
                      <span className="text-red-600 font-semibold">${sale.amountDue.toFixed(2)}</span>
                    ) : (
                      <span className="text-green-600">$0.00</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={sale.paymentMethod === 'Cash' ? 'default' : 'outline'}>
                      {sale.paymentMethod}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Sale Details - {sale.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500">Date</p>
                              <p className="font-medium">{new Date(sale.date).toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Customer</p>
                              <p className="font-medium">{sale.customerName || 'Walk-in Customer'}</p>
                            </div>
                            {sale.customerPhone && (
                              <div>
                                <p className="text-gray-500">Phone</p>
                                <p className="font-medium">{sale.customerPhone}</p>
                              </div>
                            )}
                            <div>
                              <p className="text-gray-500">Payment Method</p>
                              <p className="font-medium">{sale.paymentMethod}</p>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-2">Items</h4>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Product</TableHead>
                                  <TableHead className="text-right">Qty</TableHead>
                                  <TableHead className="text-right">Price</TableHead>
                                  <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {sale.items.map((item) => (
                                  <TableRow key={item.id}>
                                    <TableCell>{item.name}</TableCell>
                                    <TableCell className="text-right">{item.quantity}</TableCell>
                                    <TableCell className="text-right">${item.price.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">
                                      ${(item.price * item.quantity).toFixed(2)}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>

                          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                            <div className="flex justify-between">
                              <span>Subtotal:</span>
                              <span>${sale.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Tax:</span>
                              <span>${sale.tax.toFixed(2)}</span>
                            </div>
                            {sale.discount > 0 && (
                              <div className="flex justify-between text-green-600">
                                <span>Discount:</span>
                                <span>-${sale.discount.toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between font-bold text-lg pt-2 border-t">
                              <span>Total:</span>
                              <span>${sale.total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                              <span>Amount Paid:</span>
                              <span>${sale.amountPaid.toFixed(2)}</span>
                            </div>
                            {sale.amountDue > 0 && (
                              <div className="flex justify-between text-red-600 font-semibold">
                                <span>Amount Due:</span>
                                <span>${sale.amountDue.toFixed(2)}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
