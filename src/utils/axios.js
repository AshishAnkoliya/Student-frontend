import axios from "axios";

const API = axios.create({
  baseURL: "https://student-backend-omega.vercel.app/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const axiosGet = ({ url, params = {} }) => axios.get(url, { params });
export const axiosPost = ({ url, payload }) => axios.post(url, payload);
export const axiosPut = ({ url, payload }) => axios.put(url, payload);
export const axiosDelete = ({ url }) => axios.delete(url);
export const axiosPatch = ({ url, payload }) => axios.patch(url, payload);

// utils/axios.js or a separate file
export const axiosGetWithAuth = async ({ url }) => {
  const token = localStorage.getItem("token");
  return await API.get(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};