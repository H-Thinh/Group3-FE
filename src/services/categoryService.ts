import api from './api';

export const categoryService = {
  createFile: async () => {
    const response = await api.post('/category/create');
    return response.data;
  },

  deleteFile: async () => {
    const response = await api.delete('/category/delete');
    return response.data;
  },

  addCategories: async () => {
    const response = await api.post('/category/add');
    return response.data;
  },
};
