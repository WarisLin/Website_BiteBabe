import { useState } from 'react';
import { Product, Topping, getToppings, addOrder, getAdminSettings } from '@/lib/storage';
import { sendWhatsAppNotification } from '@/lib/whatsapp';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface CheckoutModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ product, isOpen, onClose }: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toppings = getToppings();

  const handleToppingToggle = (toppingId: string) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingId)
        ? prev.filter((id) => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const calculateTotal = () => {
    if (!product) return 0;
    const toppingTotal = selectedToppings.reduce((sum, toppingId) => {
      const topping = toppings.find((t) => t.id === toppingId);
      return sum + (topping?.price || 0);
    }, 0);
    return product.price + toppingTotal;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!product) return;

    if (!customerName || !address || !whatsapp) {
      toast.error('Mohon lengkapi semua data!');
      return;
    }

    setIsSubmitting(true);

    const selectedToppingObjects = toppings.filter((t) =>
      selectedToppings.includes(t.id)
    );

    const order = {
      id: Date.now().toString(),
      customerName,
      address,
      whatsapp,
      product,
      toppings: selectedToppingObjects,
      totalPrice: calculateTotal(),
      date: new Date().toISOString(),
    };

    addOrder(order);

    const adminSettings = getAdminSettings();
    sendWhatsAppNotification(order, adminSettings.whatsappNumber);

    toast.success('Pesanan berhasil! Anda akan diarahkan ke WhatsApp.');

    setTimeout(() => {
      setIsSubmitting(false);
      setCustomerName('');
      setAddress('');
      setWhatsapp('');
      setSelectedToppings([]);
      onClose();
    }, 1000);
  };

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-pink-600">
            Pesan {product.name}
          </DialogTitle>
          <DialogDescription>
            Lengkapi data di bawah untuk melanjutkan pesanan
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Info */}
          <div className="bg-pink-50 p-4 rounded-lg">
            <div className="flex gap-4">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
              ) : (
                <div className="w-24 h-24 bg-pink-100 rounded-lg flex items-center justify-center text-4xl">
                  🍪
                </div>
              )}
              <div>
                <h3 className="font-bold text-lg text-pink-600">{product.name}</h3>
                <p className="text-pink-500 font-semibold">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          </div>

          {/* Toppings */}
          {toppings.length > 0 && (
            <div className="space-y-3">
              <Label className="text-lg font-semibold text-pink-600">
                Pilih Topping Tambahan (Opsional)
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {toppings.map((topping) => (
                  <div
                    key={topping.id}
                    className="flex items-center space-x-3 bg-pink-50 p-3 rounded-lg hover:bg-pink-100 transition-colors"
                  >
                    <Checkbox
                      id={topping.id}
                      checked={selectedToppings.includes(topping.id)}
                      onCheckedChange={() => handleToppingToggle(topping.id)}
                    />
                    <label
                      htmlFor={topping.id}
                      className="flex-1 cursor-pointer flex justify-between"
                    >
                      <span className="font-medium">{topping.name}</span>
                      <span className="text-pink-600 font-semibold">
                        +Rp {topping.price.toLocaleString('id-ID')}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customer Info */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-pink-600">
                Nama Lengkap *
              </Label>
              <Input
                id="name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Masukkan nama Anda"
                required
                className="border-pink-200 focus:border-pink-400"
              />
            </div>

            <div>
              <Label htmlFor="address" className="text-pink-600">
                Alamat Lengkap *
              </Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masukkan alamat lengkap pengiriman"
                required
                rows={3}
                className="border-pink-200 focus:border-pink-400"
              />
            </div>

            <div>
              <Label htmlFor="whatsapp" className="text-pink-600">
                Nomor WhatsApp *
              </Label>
              <Input
                id="whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="contoh: 08123456789"
                required
                className="border-pink-200 focus:border-pink-400"
              />
            </div>
          </div>

          {/* Total */}
          <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-pink-700">
                Total Pembayaran:
              </span>
              <span className="text-2xl font-bold text-pink-600">
                Rp {calculateTotal().toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white font-semibold py-6 text-lg"
          >
            {isSubmitting ? 'Memproses...' : 'Konfirmasi Pesanan via WhatsApp'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}