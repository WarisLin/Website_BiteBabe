// Helper untuk integrasi WhatsApp

import { Order } from './storage';

export const sendWhatsAppNotification = (order: Order, adminWhatsApp: string) => {
  const toppingsText = order.toppings.length > 0
    ? order.toppings.map((t) => `${t.name} (+Rp ${t.price.toLocaleString('id-ID')})`).join(', ')
    : 'Tidak ada topping';

  const message = `
*PESANAN BARU - BITE BABE* 🍪

*Detail Pelanggan:*
Nama: ${order.customerName}
Alamat: ${order.address}
WhatsApp: ${order.whatsapp}

*Detail Pesanan:*
Produk: ${order.product.name}
Harga Produk: Rp ${order.product.price.toLocaleString('id-ID')}
Topping: ${toppingsText}

*Total Harga: Rp ${order.totalPrice.toLocaleString('id-ID')}*

Tanggal: ${new Date(order.date).toLocaleString('id-ID')}
  `.trim();

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
};