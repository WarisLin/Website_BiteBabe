import { useState, useEffect } from 'react';
import { Product, Topping } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface AdminProductFormProps {
  product?: Product | null;
  onSave: (product: Product) => void;
  onCancel: () => void;
}

export default function AdminProductForm({ product, onSave, onCancel }: AdminProductFormProps) {
  const [formData, setFormData] = useState<Product>({
    id: '',
    name: '',
    price: 0,
    stock: 0,
    image: '',
    description: '',
  });

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('Ukuran gambar maksimal 2MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || formData.price <= 0 || formData.stock < 0) {
      toast.error('Mohon lengkapi semua data dengan benar!');
      return;
    }

    const productToSave = {
      ...formData,
      id: formData.id || Date.now().toString(),
    };

    onSave(productToSave);
    toast.success(product ? 'Produk berhasil diupdate!' : 'Produk berhasil ditambahkan!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Nama Produk *</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="contoh: Cokelat Klasik"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Deskripsi</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Deskripsi produk (opsional)"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="price">Harga (Rp) *</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            placeholder="25000"
            required
            min="0"
          />
        </div>

        <div>
          <Label htmlFor="stock">Stok *</Label>
          <Input
            id="stock"
            type="number"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
            placeholder="50"
            required
            min="0"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="image">Upload Gambar Produk</Label>
        <Input
          id="image"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="cursor-pointer"
        />
        {formData.image && (
          <div className="mt-2">
            <img
              src={formData.image}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-lg border-2 border-pink-200"
            />
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <Button
          type="submit"
          className="flex-1 bg-pink-500 hover:bg-pink-600"
        >
          {product ? 'Update Produk' : 'Tambah Produk'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Batal
        </Button>
      </div>
    </form>
  );
}

interface ToppingFormProps {
  topping?: Topping | null;
  onSave: (topping: Topping) => void;
  onCancel: () => void;
}

export function ToppingForm({ topping, onSave, onCancel }: ToppingFormProps) {
  const [formData, setFormData] = useState<Topping>({
    id: '',
    name: '',
    price: 0,
  });

  useEffect(() => {
    if (topping) {
      setFormData(topping);
    }
  }, [topping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || formData.price <= 0) {
      toast.error('Mohon lengkapi semua data dengan benar!');
      return;
    }

    const toppingToSave = {
      ...formData,
      id: formData.id || Date.now().toString(),
    };

    onSave(toppingToSave);
    toast.success(topping ? 'Topping berhasil diupdate!' : 'Topping berhasil ditambahkan!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="topping-name">Nama Topping *</Label>
        <Input
          id="topping-name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="contoh: Chocochips"
          required
        />
      </div>

      <div>
        <Label htmlFor="topping-price">Harga Tambahan (Rp) *</Label>
        <Input
          id="topping-price"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          placeholder="5000"
          required
          min="0"
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button
          type="submit"
          className="flex-1 bg-pink-500 hover:bg-pink-600"
        >
          {topping ? 'Update Topping' : 'Tambah Topping'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Batal
        </Button>
      </div>
    </form>
  );
}