import axios from 'axios';

const API_URL = (import.meta.env.VITE_API_URL || 'https://backend-one-phi-ja2a5oqi93.vercel.app') + '/api/github/';

const getRepository = async (query, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: { query },
  };

  const response = await axios.get(API_URL + 'repository', config);
  return response.data;
};

const getLanguages = async (query, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` }, params: { query } };
  const response = await axios.get(API_URL + 'repository/languages', config);
  return response.data;
};

const getCommits = async (query, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` }, params: { query } };
  const response = await axios.get(API_URL + 'repository/commits', config);
  return response.data;
};

const githubService = { getRepository, getLanguages, getCommits };
export default githubService;
