import api from './api';

export const productService = {
  createFile: async () => {
    const response = await api.post('/product/create');
    return response.data;
  },

  deleteFile: async () => {
    const response = await api.delete('/product/delete');
    return response.data;
  },

  addProducts: async () => {
    const response = await api.post('/product/add');
    return response.data;
  },

  getProducts: async () => {
    const response = await api.get('/product/list');
    return response.data;
  },
};
