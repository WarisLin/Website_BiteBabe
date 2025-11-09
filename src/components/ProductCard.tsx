import { Product } from '@/lib/storage';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

export default function ProductCard({ product, onOrder }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-pink-200 bg-white">
      <div className="aspect-square overflow-hidden bg-pink-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pink-300">
            <span className="text-6xl">🍪</span>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="text-xl font-bold text-pink-600 mb-2">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-gray-600 mb-3">{product.description}</p>
        )}
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-pink-500">
            Rp {product.price.toLocaleString('id-ID')}
          </span>
          <span className="text-sm text-gray-500">
            Stok: {product.stock}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={() => onOrder(product)}
          disabled={product.stock === 0}
          className="w-full bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white font-semibold"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.stock === 0 ? 'Stok Habis' : 'Pesan Sekarang'}
        </Button>
      </CardFooter>
    </Card>
  );
}