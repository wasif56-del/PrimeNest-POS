import { POSTerminal } from './POSTerminal';
import { Product, Sale } from '../App';

interface AddSaleProps {
  products: Product[];
  onUpdateProducts: (products: Product[]) => void;
  onAddSale: (sale: Sale) => void;
}

export function AddSale({ products, onUpdateProducts, onAddSale }: AddSaleProps) {
  return (
    <div>
      <POSTerminal
        products={products}
        onUpdateProducts={onUpdateProducts}
        onAddSale={onAddSale}
      />
    </div>
  );
}
