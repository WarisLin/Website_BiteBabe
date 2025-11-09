// LocalStorage management untuk data produk, topping, dan pesanan

export interface Topping {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string; // base64 atau URL
  description?: string;
}

export interface Order {
  id: string;
  customerName: string;
  address: string;
  whatsapp: string;
  product: Product;
  toppings: Topping[];
  totalPrice: number;
  date: string;
}

export interface AdminSettings {
  whatsappNumber: string;
}

const STORAGE_KEYS = {
  PRODUCTS: 'bitebabe_products',
  TOPPINGS: 'bitebabe_toppings',
  ORDERS: 'bitebabe_orders',
  ADMIN_SETTINGS: 'bitebabe_admin_settings',
};

// Initialize default data
export const initializeDefaultData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    const defaultProducts: Product[] = [
      {
        id: '1',
        name: 'Cokelat Klasik',
        price: 25000,
        stock: 50,
        image: '',
        description: 'Kokis cokelat klasik yang lezat',
      },
      {
        id: '2',
        name: 'Matcha',
        price: 30000,
        stock: 30,
        image: '',
        description: 'Kokis dengan rasa matcha premium',
      },
      {
        id: '3',
        name: 'Red Velvet',
        price: 32000,
        stock: 25,
        image: '',
        description: 'Kokis red velvet yang lembut',
      },
    ];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
  }

  if (!localStorage.getItem(STORAGE_KEYS.TOPPINGS)) {
    const defaultToppings: Topping[] = [
      { id: '1', name: 'Chocochips', price: 5000 },
      { id: '2', name: 'Marshmallow', price: 4000 },
      { id: '3', name: 'Almond Slices', price: 6000 },
    ];
    localStorage.setItem(STORAGE_KEYS.TOPPINGS, JSON.stringify(defaultToppings));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
  }

  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_SETTINGS)) {
    const defaultSettings: AdminSettings = {
      whatsappNumber: '6285122314328',
    };
    localStorage.setItem(STORAGE_KEYS.ADMIN_SETTINGS, JSON.stringify(defaultSettings));
  }
};

// Products
export const getProducts = (): Product[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return data ? JSON.parse(data) : [];
};

export const saveProducts = (products: Product[]) => {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
};

export const addProduct = (product: Product) => {
  const products = getProducts();
  products.push(product);
  saveProducts(products);
};

export const updateProduct = (id: string, updatedProduct: Product) => {
  const products = getProducts();
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = updatedProduct;
    saveProducts(products);
  }
};

export const deleteProduct = (id: string) => {
  const products = getProducts().filter((p) => p.id !== id);
  saveProducts(products);
};

// Toppings
export const getToppings = (): Topping[] => {
  const data = localStorage.getItem(STORAGE_KEYS.TOPPINGS);
  return data ? JSON.parse(data) : [];
};

export const saveToppings = (toppings: Topping[]) => {
  localStorage.setItem(STORAGE_KEYS.TOPPINGS, JSON.stringify(toppings));
};

export const addTopping = (topping: Topping) => {
  const toppings = getToppings();
  toppings.push(topping);
  saveToppings(toppings);
};

export const updateTopping = (id: string, updatedTopping: Topping) => {
  const toppings = getToppings();
  const index = toppings.findIndex((t) => t.id === id);
  if (index !== -1) {
    toppings[index] = updatedTopping;
    saveToppings(toppings);
  }
};

export const deleteTopping = (id: string) => {
  const toppings = getToppings().filter((t) => t.id !== id);
  saveToppings(toppings);
};

// Orders
export const getOrders = (): Order[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
  return data ? JSON.parse(data) : [];
};

export const addOrder = (order: Order) => {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
};

// Admin Settings
export const getAdminSettings = (): AdminSettings => {
  const data = localStorage.getItem(STORAGE_KEYS.ADMIN_SETTINGS);
  return data ? JSON.parse(data) : { whatsappNumber: '628123456789' };
};

export const saveAdminSettings = (settings: AdminSettings) => {
  localStorage.setItem(STORAGE_KEYS.ADMIN_SETTINGS, JSON.stringify(settings));
};