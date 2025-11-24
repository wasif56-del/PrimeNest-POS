import { Purchase } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface PurchasesListProps {
  purchases: Purchase[];
}

export function PurchasesList({ purchases }: PurchasesListProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>All Purchases ({purchases.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {purchases.length === 0 ? (
          <p className="text-center text-gray-500 py-12">No purchases recorded yet</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Purchase ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Paid</TableHead>
                <TableHead>Due</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchases.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell className="font-mono text-sm">{purchase.id}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(purchase.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="font-medium">{purchase.supplierName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {purchase.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold">${purchase.total.toFixed(2)}</TableCell>
                  <TableCell className="text-green-600">${purchase.amountPaid.toFixed(2)}</TableCell>
                  <TableCell>
                    {purchase.amountDue > 0 ? (
                      <span className="text-orange-600 font-semibold">${purchase.amountDue.toFixed(2)}</span>
                    ) : (
                      <span className="text-green-600">$0.00</span>
                    )}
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
                          <DialogTitle>Purchase Details - {purchase.id}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500">Date</p>
                              <p className="font-medium">{new Date(purchase.date).toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Supplier</p>
                              <p className="font-medium">{purchase.supplierName}</p>
                            </div>
                          </div>

                          {purchase.notes && (
                            <div>
                              <p className="text-gray-500 text-sm">Notes</p>
                              <p className="text-sm bg-gray-50 p-3 rounded">{purchase.notes}</p>
                            </div>
                          )}

                          <div>
                            <h4 className="font-semibold mb-2">Items</h4>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Product</TableHead>
                                  <TableHead className="text-right">Qty</TableHead>
                                  <TableHead className="text-right">Cost Price</TableHead>
                                  <TableHead className="text-right">Total</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {purchase.items.map((item, index) => (
                                  <TableRow key={index}>
                                    <TableCell>{item.productName}</TableCell>
                                    <TableCell className="text-right">{item.quantity}</TableCell>
                                    <TableCell className="text-right">${item.costPrice.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">
                                      ${(item.costPrice * item.quantity).toFixed(2)}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>

                          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                            <div className="flex justify-between font-bold text-lg pt-2 border-t">
                              <span>Total:</span>
                              <span>${purchase.total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-green-600">
                              <span>Amount Paid:</span>
                              <span>${purchase.amountPaid.toFixed(2)}</span>
                            </div>
                            {purchase.amountDue > 0 && (
                              <div className="flex justify-between text-orange-600 font-semibold">
                                <span>Amount Due:</span>
                                <span>${purchase.amountDue.toFixed(2)}</span>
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
