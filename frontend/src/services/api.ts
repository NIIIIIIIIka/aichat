import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatApi = {
  sendMessage: async (roomId: number, userPrompt: string) => {
    const response = await apiClient.post(`/${roomId}/chat`, null, {
      params: { userPrompt },
    });
    return response.data;
  },

  getRooms: async () => {
    const response = await apiClient.get('/rooms');
    return response.data;
  },
};
