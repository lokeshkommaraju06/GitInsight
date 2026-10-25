import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || 'https://backend-one-phi-ja2a5oqi93.vercel.app') + '/api/bookmarks/';

const getConfig = (token) => ({
  headers: { Authorization: `Bearer ${token}` }
});

const addBookmark = async (bookmarkData, token) => {
  const response = await axios.post(API_URL, bookmarkData, getConfig(token));
  return response.data;
};

const getBookmarks = async (token) => {
  const response = await axios.get(API_URL, getConfig(token));
  return response.data;
};

const deleteBookmark = async (id, token) => {
  const response = await axios.delete(API_URL + id, getConfig(token));
  return response.data;
};

const bookmarkService = { addBookmark, getBookmarks, deleteBookmark };
export default bookmarkService;
