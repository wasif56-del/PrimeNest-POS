import { Product } from '../App';
import { Button } from './ui/button';
import { Plus, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const isLowStock = product.stock < 10 && product.stock > 0;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl hover:border-blue-300 transition-all cursor-pointer group">
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 relative">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium">
              Out of Stock
            </span>
          </div>
        )}
        {isLowStock && !isOutOfStock && (
          <div className="absolute top-2 right-2">
            <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium shadow-lg">
              Low Stock
            </span>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h3 className="text-gray-900 font-medium line-clamp-2 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl text-blue-600 font-semibold">${product.price.toFixed(2)}</p>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
              <Package className="w-3 h-3" />
              Stock: {product.stock}
            </p>
          </div>
        </div>
        <Button
          onClick={() => onAddToCart(product)}
          className="w-full shadow-md hover:shadow-lg transition-shadow"
          size="sm"
          disabled={product.stock === 0}
        >
          <Plus className="w-4 h-4 mr-1" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}