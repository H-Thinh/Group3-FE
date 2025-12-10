import api from './api';

interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export const orderService = {
  createOrder: async (
    userId: number,
    totalAmount: number,
    orderStatus: string,
    paymentStatus: string,
    items: OrderItem[]
  ) => {
    const response = await api.post('/order/add', {
      user_id: userId,
      total_amount: totalAmount,
      order_status: orderStatus,
      payment_status: paymentStatus,
      items,
    });
    return response.data;
  },
};
