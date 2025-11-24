import { useState } from 'react';
import { Product, Purchase } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';

interface AddPurchaseProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  onAddPurchase: (purchase: Purchase) => void;
}

interface PurchaseItem {
  productId: string;
  productName: string;
  quantity: number;
  costPrice: number;
}

export function AddPurchase({ products, onUpdateProducts, onAddPurchase }: AddPurchaseProps) {
  const [supplierName, setSupplierName] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [items, setItems] = useState<PurchaseItem[]>([]);
  const [amountPaid, setAmountPaid] = useState('');
  const [notes, setNotes] = useState('');

  const handleAddItem = () => {
    if (!selectedProduct || !quantity || !costPrice) {
      alert('Please fill in all fields');
      return;
    }

    const product = products.find((p) => p.id === selectedProduct);
    if (!product) return;

    const newItem: PurchaseItem = {
      productId: product.id,
      productName: product.name,
      quantity: parseInt(quantity),
      costPrice: parseFloat(costPrice),
    };

    setItems([...items, newItem]);
    setSelectedProduct('');
    setQuantity('');
    setCostPrice('');
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const total = items.reduce((sum, item) => sum + item.quantity * item.costPrice, 0);
  const paidAmount = parseFloat(amountPaid) || 0;
  const amountDue = Math.max(0, total - paidAmount);

  const handleSubmit = () => {
    if (!supplierName || items.length === 0) {
      alert('Please enter supplier name and add items');
      return;
    }

    const purchase: Purchase = {
      id: `PUR-${Date.now()}`,
      supplierName,
      items: [...items],
      total,
      amountPaid: paidAmount,
      amountDue,
      date: new Date(),
      notes: notes || undefined,
    };

    // Update product stock
    const updatedProducts = products.map((product) => {
      const purchaseItem = items.find((item) => item.productId === product.id);
      if (purchaseItem) {
        return {
          ...product,
          stock: product.stock + purchaseItem.quantity,
        };
      }
      return product;
    });

    onUpdateProducts(updatedProducts);
    onAddPurchase(purchase);

    // Reset form
    setSupplierName('');
    setItems([]);
    setAmountPaid('');
    setNotes('');

    alert('Purchase added successfully!');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Purchase Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="supplier">Supplier Name *</Label>
              <Input
                id="supplier"
                value={supplierName}
                onChange={(e) => setSupplierName(e.target.value)}
                placeholder="Enter supplier name"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="product">Select Product *</Label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="costPrice">Cost Price *</Label>
                <Input
                  id="costPrice"
                  type="number"
                  step="0.01"
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  placeholder="0.00"
                />
              </div>
            </div>

            <Button onClick={handleAddItem} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>

            {items.length > 0 && (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead className="text-center">Quantity</TableHead>
                      <TableHead className="text-right">Cost Price</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead className="w-[40px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.productName}</TableCell>
                        <TableCell className="text-center">{item.quantity}</TableCell>
                        <TableCell className="text-right">${item.costPrice.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-semibold">
                          ${(item.quantity * item.costPrice).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0"
                            onClick={() => removeItem(index)}
                          >
                            <Trash2 className="w-3 h-3 text-red-500" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional notes..."
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-bold text-xl text-indigo-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amountPaid">Amount Paid</Label>
              <Input
                id="amountPaid"
                type="number"
                step="0.01"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                placeholder="0.00"
              />
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Amount Due:</span>
                <span className={`font-bold text-lg ${amountDue > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  ${amountDue.toFixed(2)}
                </span>
              </div>
            </div>

            <Button onClick={handleSubmit} className="w-full" size="lg" disabled={items.length === 0}>
              <ShoppingCart className="w-5 h-5 mr-2" />
              Complete Purchase
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
