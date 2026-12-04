import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL

const api = axios.create({
  baseURL:  API_BASE_URL,
  withCredentials: true, // optional, needed if you're using cookies
})

export default api
