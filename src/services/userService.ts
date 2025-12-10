import api from './api';

export const userService = {
  createFile: async () => {
    const response = await api.post('/user/create');
    return response.data;
  },

  deleteFile: async () => {
    const response = await api.delete('/user/delete');
    return response.data;
  },

  addUsers: async () => {
    const response = await api.post('/user/add');
    return response.data;
  },
};
