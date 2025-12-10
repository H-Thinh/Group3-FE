import api from './api';

export const cartService = {
  createCart: async (userId: number) => {
    const response = await api.post('/cart/create', { user_id: userId });
    return response.data;
  },

  getCartByUserId: async (userId: number) => {
    const response = await api.get(`/cart/user/${userId}`);
    return response.data;
  },

  addToCart: async (userId: number, items: { [productId: number]: number }) => {
    const response = await api.post('/cart/add', { user_id: userId, items });
    return response.data;
  },

  getCarts: async (cartId: number, userId: number) => {
    const response = await api.get(`/cart/show/${cartId}/${userId}`);
    return response.data;
  },

  getProductForCart: async (cartId: number, userId: number) => {
    const response = await api.get(`/cart/list/${cartId}/${userId}`);
    return response.data;
  },

  updateCart: async (cartId: number, items: { [productId: number]: number }) => {
    const response = await api.put(`/cart/update/${cartId}`, { items });
    return response.data;
  },

  deleteCartItem: async (cartId: number, productId: number) => {
    const response = await api.delete(`/cart/delete/${cartId}/${productId}`);
    return response.data;
  },
};
