// src/helpers/auth.js

// Save user data after successful login
export const loginUser = (userData) => {
  localStorage.setItem("user", JSON.stringify(userData));
};

// Get current logged-in user
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("user");
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem("user");
};
