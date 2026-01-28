import httpClient from "../configurations/httpClient";
import { API } from "../configurations/configuration";

export const login = async (username, password) => {
  return await httpClient.post(API.LOGIN, { username, password });
};

export const logOut = () => {
  // Xóa token hoặc session từ localStorage
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  
  // Có thể thêm logic gọi API logout nếu cần
  // return await httpClient.post(API.LOGOUT);
};

export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  return token !== null;
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const setUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};
