import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Product,
  Topping,
  Order,
  getProducts,
  getToppings,
  getOrders,
  addProduct,
  updateProduct,
  deleteProduct,
  addTopping,
  updateTopping,
  deleteTopping,
  getAdminSettings,
  saveAdminSettings,
} from '@/lib/storage';
import AdminProductForm, { ToppingForm } from '@/components/AdminProductForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Save, LogOut, ShoppingBag, Cookie, Sparkles, ShoppingCart, Settings as SettingsIcon } from 'lucide-react';

export default function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [toppings, setToppings] = useState<Topping[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [whatsappNumber, setWhatsappNumber] = useState('');

  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [isToppingFormOpen, setIsToppingFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingTopping, setEditingTopping] = useState<Topping | null>(null);

  useEffect(() => {
    // Check authentication
    const isAuthenticated = sessionStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }
    loadData();
  }, [navigate]);

  const loadData = () => {
    setProducts(getProducts());
    setToppings(getToppings());
    setOrders(getOrders());
    const settings = getAdminSettings();
    setWhatsappNumber(settings.whatsappNumber);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authenticated');
    toast.success('Logout berhasil!');
    navigate('/admin');
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      updateProduct(product.id, product);
    } else {
      addProduct(product);
    }
    setIsProductFormOpen(false);
    setEditingProduct(null);
    loadData();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Yakin ingin menghapus produk ini?')) {
      deleteProduct(id);
      loadData();
      toast.success('Produk berhasil dihapus!');
    }
  };

  const handleSaveTopping = (topping: Topping) => {
    if (editingTopping) {
      updateTopping(topping.id, topping);
    } else {
      addTopping(topping);
    }
    setIsToppingFormOpen(false);
    setEditingTopping(null);
    loadData();
  };

  const handleDeleteTopping = (id: string) => {
    if (confirm('Yakin ingin menghapus topping ini?')) {
      deleteTopping(id);
      loadData();
      toast.success('Topping berhasil dihapus!');
    }
  };

  const handleSaveWhatsApp = () => {
    saveAdminSettings({ whatsappNumber });
    toast.success('Nomor WhatsApp berhasil disimpan!');
  };

  const menuItems = [
    { id: 'products', label: 'Produk', icon: Cookie },
    { id: 'toppings', label: 'Topping', icon: Sparkles },
    { id: 'orders', label: 'Pesanan', icon: ShoppingCart },
    { id: 'settings', label: 'Pengaturan', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-pink-200 shadow-lg">
        <div className="p-6 border-b border-pink-200">
          <div className="flex items-center gap-3 mb-2">
            <img
              src="/logo.jpg"
              alt="Bite Babe Logo"
              className="h-12 w-12 object-contain rounded-full border-2 border-pink-300"
            />
            <div>
              <h2 className="text-lg font-bold text-pink-600">Bite Babe</h2>
              <p className="text-xs text-gray-500">Admin Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-pink-400 to-pink-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-pink-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t border-pink-200">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full border-pink-300 text-pink-600 hover:bg-pink-50"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Products Tab */}
          {activeTab === 'products' && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl text-pink-600">Kelola Produk Kokis</CardTitle>
                    <CardDescription>Tambah, edit, atau hapus produk</CardDescription>
                  </div>
                  <Button
                    onClick={() => {
                      setEditingProduct(null);
                      setIsProductFormOpen(true);
                    }}
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Produk
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Gambar</TableHead>
                      <TableHead>Nama</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Stok</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">
                              🍪
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>Rp {product.price.toLocaleString('id-ID')}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingProduct(product);
                                setIsProductFormOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Toppings Tab */}
          {activeTab === 'toppings' && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl text-pink-600">Kelola Topping</CardTitle>
                    <CardDescription>Tambah, edit, atau hapus topping</CardDescription>
                  </div>
                  <Button
                    onClick={() => {
                      setEditingTopping(null);
                      setIsToppingFormOpen(true);
                    }}
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Topping
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Topping</TableHead>
                      <TableHead>Harga Tambahan</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {toppings.map((topping) => (
                      <TableRow key={topping.id}>
                        <TableCell className="font-medium">{topping.name}</TableCell>
                        <TableCell>Rp {topping.price.toLocaleString('id-ID')}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingTopping(topping);
                                setIsToppingFormOpen(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteTopping(topping.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-pink-600">Daftar Pesanan</CardTitle>
                <CardDescription>Semua pesanan yang masuk</CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Belum ada pesanan</p>
                ) : (
                  <div className="space-y-4">
                    {orders.reverse().map((order) => (
                      <Card key={order.id} className="border-pink-200">
                        <CardContent className="pt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold text-pink-600 mb-2">Data Pelanggan</h4>
                              <p><strong>Nama:</strong> {order.customerName}</p>
                              <p><strong>WhatsApp:</strong> {order.whatsapp}</p>
                              <p><strong>Alamat:</strong> {order.address}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-pink-600 mb-2">Detail Pesanan</h4>
                              <p><strong>Produk:</strong> {order.product.name}</p>
                              <p>
                                <strong>Topping:</strong>{' '}
                                {order.toppings.length > 0
                                  ? order.toppings.map((t) => t.name).join(', ')
                                  : 'Tidak ada'}
                              </p>
                              <p className="text-lg font-bold text-pink-600 mt-2">
                                Total: Rp {order.totalPrice.toLocaleString('id-ID')}
                              </p>
                              <p className="text-sm text-gray-500 mt-1">
                                {new Date(order.date).toLocaleString('id-ID')}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-pink-600">Pengaturan WhatsApp</CardTitle>
                <CardDescription>
                  Nomor WhatsApp yang akan menerima notifikasi pesanan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="whatsapp">Nomor WhatsApp Admin</Label>
                  <Input
                    id="whatsapp"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="contoh: 628123456789"
                    className="max-w-md"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Format: 628xxxxxxxxxx (gunakan kode negara 62 tanpa +)
                  </p>
                </div>
                <Button
                  onClick={handleSaveWhatsApp}
                  className="bg-pink-500 hover:bg-pink-600"
                >
                  <Save className="mr-2 h-4 w-4" />
                  Simpan Pengaturan
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Product Form Dialog */}
      <Dialog open={isProductFormOpen} onOpenChange={setIsProductFormOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-pink-600">
              {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
            </DialogTitle>
            <DialogDescription>
              Lengkapi form di bawah untuk {editingProduct ? 'mengupdate' : 'menambahkan'} produk
            </DialogDescription>
          </DialogHeader>
          <AdminProductForm
            product={editingProduct}
            onSave={handleSaveProduct}
            onCancel={() => {
              setIsProductFormOpen(false);
              setEditingProduct(null);
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Topping Form Dialog */}
      <Dialog open={isToppingFormOpen} onOpenChange={setIsToppingFormOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-pink-600">
              {editingTopping ? 'Edit Topping' : 'Tambah Topping Baru'}
            </DialogTitle>
            <DialogDescription>
              Lengkapi form di bawah untuk {editingTopping ? 'mengupdate' : 'menambahkan'} topping
            </DialogDescription>
          </DialogHeader>
          <ToppingForm
            topping={editingTopping}
            onSave={handleSaveTopping}
            onCancel={() => {
              setIsToppingFormOpen(false);
              setEditingTopping(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}