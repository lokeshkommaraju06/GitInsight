import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || 'https://backend-one-phi-ja2a5oqi93.vercel.app') + '/api/history/';

const getHistory = async (token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };
  const response = await axios.get(API_URL, config);
  return response.data;
};

const historyService = { getHistory };
export default historyService;
