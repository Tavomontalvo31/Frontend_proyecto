import axios from "axios";
import { config } from "rxjs";

const api = axios.create({
    baseURL: 'http://localhost:3000/api'
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers['x-auth-token'] = token
    }

    return config
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message
        if (message === 'Not valid token') {
            localStorage.removeItem('token')
            window.location.href = '/login'
        }

        return Promise.reject(error)
    }
)

export default api