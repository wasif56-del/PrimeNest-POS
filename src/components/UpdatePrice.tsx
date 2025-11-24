import { useState } from 'react';
import { Product } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Search, Save } from 'lucide-react';

interface UpdatePriceProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
}

export function UpdatePrice({ products, onUpdateProducts }: UpdatePriceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [prices, setPrices] = useState<{ [key: string]: string }>({});

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePriceChange = (id: string, newPrice: string) => {
    setPrices({ ...prices, [id]: newPrice });
  };

  const handleSave = () => {
    const updatedProducts = products.map((p) => {
      if (prices[p.id]) {
        return { ...p, price: parseFloat(prices[p.id]) };
      }
      return p;
    });

    onUpdateProducts(updatedProducts);
    setPrices({});
    alert('Prices updated successfully!');
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Update Prices</CardTitle>
          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSave} disabled={Object.keys(prices).length === 0}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Current Price</TableHead>
              <TableHead>New Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell className="font-semibold text-gray-900">
                  ${product.price.toFixed(2)}
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    step="0.01"
                    value={prices[product.id] || ''}
                    onChange={(e) => handlePriceChange(product.id, e.target.value)}
                    placeholder={product.price.toFixed(2)}
                    className="w-32"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
