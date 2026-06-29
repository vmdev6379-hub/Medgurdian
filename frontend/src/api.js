// API configuration
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '' 
  : 'http://localhost:5000';

export const API_URLS = {
  login: `${API_BASE_URL}/login`,
  register: `${API_BASE_URL}/register`,
  symptoms: `${API_BASE_URL}/api/symptoms`,
  predict: `${API_BASE_URL}/predict`,
  profile: `${API_BASE_URL}/api/user/profile`,
  logout: `${API_BASE_URL}/logout`
};

export const axiosConfig = {
  withCredentials: true
};
