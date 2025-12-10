import api from './api';

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (name: string, email: string, password: string, avatar?: string) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
      avatar,
    });
    return response.data;
  },
};
