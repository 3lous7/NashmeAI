import { api } from './api';

export interface ChatbotConfig {
  name: string;
  type: 'instagram_store' | 'clinic' | 'restaurant';
  tone: 'jordanian' | 'enthusiastic' | 'calm' | 'formal';
  business_info: Record<string, any>;
}

export const chatbotService = {
  create: async (config: ChatbotConfig) => {
    const response = await api.post('/chatbots', config);
    return response.data;
  },

  list: async () => {
    const response = await api.get('/chatbots');
    return response.data;
  },

  get: async (id: string) => {
    const response = await api.get(`/chatbots/${id}`);
    return response.data;
  },

  sendMessage: async (chatbotId: string, message: string) => {
    const response = await api.post(`/chatbots/${chatbotId}/message`, { message });
    return response.data;
  },
};