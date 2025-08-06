// // src/services/api.js
// import axios from 'axios';

// // Update this URL to match your PHP backend location
// const API_BASE_URL = 'http://localhost/blog-post/'; // Adjust this path

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
//   timeout: 10000, // 10 second timeout
// });

// // Add request interceptor for debugging
// api.interceptors.request.use(
//   (config) => {
//     console.log('Making request to:', config.baseURL + config.url);
//     console.log('Request data:', config.data);
//     return config;
//   },
//   (error) => {
//     console.error('Request error:', error);
//     return Promise.reject(error);
//   }
// );

// // Add response interceptor for debugging
// api.interceptors.response.use(
//   (response) => {
//     console.log('Response received:', response.data);
//     return response;
//   },
//   (error) => {
//     console.error('Response error:', error.response || error.message);
//     return Promise.reject(error);
//   }
// );

// // Auth API calls
// export const authAPI = {
//   register: (userData) => api.post('/register.php', userData),
//   login: (credentials) => api.post('/login.php', credentials),
//   logout: () => api.post('/logout.php'),
// };

// // Categories API calls
// export const categoryAPI = {
//   getAll: () => api.get('/categories.php'),
//   create: (categoryData) => api.post('/categories.php', categoryData),
//   update: (id, categoryData) => api.put(`/categories.php?id=${id}`, categoryData),
//   delete: (id) => api.delete(`/categories.php?id=${id}`),
// };

// // Posts API calls
// export const postAPI = {
//   getAll: () => api.get('/posts.php'),
//   getById: (id) => api.get(`/posts.php?id=${id}`),
//   create: (postData) => api.post('/posts.php', postData),
//   update: (id, postData) => api.put(`/posts.php?id=${id}`, postData),
//   delete: (id) => api.delete(`/posts.php?id=${id}`),
// };

// export default api;

// import axios from 'axios';

// const BASE_URL = 'http://localhost/blog-post'; // Adjust if needed

// export const authAPI = {
//   register: (data) => {
//     const formData = new FormData();
//     for (let key in data) {
//       formData.append(key, data[key]);
//     }

//     return axios.post(`${BASE_URL}/register.php`, formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });
//   },
//   login: (data) => {
//     return axios.post(`${BASE_URL}/login.php`, data, {
      
//     });
//   },
//   logout: () => {
//     return axios.post(`${BASE_URL}/logout.php`, null, {
//       headers: {
//         'Content-Type': 'application/json',
//       },
//     });
//   },
// };

import axios from 'axios';

const BASE_URL = 'http://localhost/blog-post'; // adjust as needed

export const authAPI = {
  register: (formData) => axios.post(`${BASE_URL}/register.php`, formData),
  login: (formData) => axios.post(`${BASE_URL}/login.php`, formData),
  logout: () => axios.post(`${BASE_URL}/logout.php`),
  displaypost: () => axios.get(`${BASE_URL}/displaypost.php`),
  // createPost: (formData) => axios.post(`${BASE_URL}/createpost.php`, formData),
  // updatePost: (id, formData) => axios.put(`${BASE_URL}/updatepost.php?id=${id}`, formData),
  // deletePost: (id) => axios.delete(`${BASE_URL}/deletepost.php?id=${id}`),
};

