import api from './api';

export const brandService = {
  createFile: async () => {
    const response = await api.post('/brand/create');
    return response.data;
  },

  deleteFile: async () => {
    const response = await api.delete('/brand/delete');
    return response.data;
  },

  addBrands: async () => {
    const response = await api.post('/brand/add');
    return response.data;
  },
};
