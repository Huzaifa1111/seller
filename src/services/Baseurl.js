import Axios from 'axios';

const token =
  typeof window !== 'undefined' ? localStorage.getItem('token') : null;

const API = Axios.create({
  baseURL: 'https://backend.naxi.ae',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  },
});

export default API;
