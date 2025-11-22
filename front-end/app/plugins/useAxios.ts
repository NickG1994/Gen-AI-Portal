import axios from 'axios'

// Create and export the axios instance so other modules can import it directly
export const api = axios.create({
    // Base URL includes the API endpoint so callers can use short paths like '/login'
    baseURL: 'http://127.0.0.1:8000', // Replace with your API base URL + endpoint
    timeout: 10000,
})

// Optional: attach interceptors
api.interceptors.request.use(
    (config) => {
        // e.g. attach auth token from runtime config or cookies
        return config
    },
    (error) => Promise.reject(error)
)

api.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
)

export default defineNuxtPlugin((nuxtApp) => {
    // Provide the instance to the Nuxt app as $api (accessible via useNuxtApp().$api)
    return {
        provide: {
            api,
        },
    }
})
