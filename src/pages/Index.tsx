import { useState, useEffect } from 'react';
import { Product, getProducts, initializeDefaultData } from '@/lib/storage';
import ProductCard from '@/components/ProductCard';
import CheckoutModal from '@/components/CheckoutModal';
import { Button } from '@/components/ui/button';
import { X, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Index() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    initializeDefaultData();
    loadProducts();
  }, []);

  const loadProducts = () => {
    const loadedProducts = getProducts();
    setProducts(loadedProducts);
  };

  const handleOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  const handleLogoClick = () => {
    setIsSidebarOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40 border-b-4 border-pink-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-4 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <img
                src="/logo.jpg"
                alt="Bite Babe Logo"
                className="h-16 w-16 object-contain rounded-full border-2 border-pink-300"
              />
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                  Bite Babe
                </h1>
                <p className="text-sm text-gray-600">Soft Cookies - Lembut & Lezat</p>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-pink-200 bg-gradient-to-r from-pink-50 to-pink-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Bite Babe Logo"
                className="h-12 w-12 object-contain rounded-full border-2 border-pink-300"
              />
              <div>
                <h2 className="text-lg font-bold text-pink-600">Bite Babe</h2>
                <p className="text-xs text-gray-500">Admin Menu</p>
              </div>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 hover:bg-pink-200 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-pink-600" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <Button
            onClick={() => {
              setIsSidebarOpen(false);
              navigate('/admin');
            }}
            className="w-full bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white font-semibold py-6 text-lg"
          >
            <Lock className="mr-2 h-5 w-5" />
            Admin Dashboard
          </Button>
          
          <div className="mt-6 p-4 bg-pink-50 rounded-lg border border-pink-200">
            <p className="text-sm text-gray-600 text-center">
              Klik untuk masuk ke halaman admin dan kelola toko Anda
            </p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-5xl font-bold text-pink-600 mb-4">
            🍪 Selamat Datang di Bite Babe! 🍪
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Nikmati kelezatan kokis lembut kami dengan berbagai pilihan rasa dan topping premium.
            Pesan sekarang dan rasakan sensasi gigitan yang tak terlupakan!
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-pink-600 mb-3">
            Menu Kokis Kami
          </h3>
          <p className="text-gray-600 text-lg">
            Pilih rasa favorit Anda dan tambahkan topping sesuai selera
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              Belum ada produk tersedia. Silakan hubungi admin.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOrder={handleOrder}
              />
            ))}
          </div>
        )}
      </section>

      {/* Features Section - Made Smaller */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="text-center p-4 bg-white rounded-lg shadow border border-pink-200">
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="text-base font-bold text-pink-600 mb-1">Pesan Mudah</h4>
            <p className="text-xs text-gray-600">
              Tanpa registrasi, langsung pesan via WhatsApp
            </p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow border border-pink-200">
            <div className="text-3xl mb-2">✨</div>
            <h4 className="text-base font-bold text-pink-600 mb-1">Topping Premium</h4>
            <p className="text-xs text-gray-600">
              Pilih topping favorit untuk pengalaman lebih nikmat
            </p>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow border border-pink-200">
            <div className="text-3xl mb-2">🚀</div>
            <h4 className="text-base font-bold text-pink-600 mb-1">Respon Cepat</h4>
            <p className="text-xs text-gray-600">
              Admin akan segera merespons pesanan Anda
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">Bite Babe - Soft Cookies</p>
          <p className="text-pink-100">© 2025 Bite Babe. All rights reserved.</p>
        </div>
      </footer>

      {/* Checkout Modal */}
      <CheckoutModal
        product={selectedProduct}
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setSelectedProduct(null);
        }}
      />
    </div>
  );
}