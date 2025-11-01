import axios from 'axios'
export default defineNuxtPlugin((nuxtApp) => {
    try {
        const api = axios.create({
            baseURL: 'https://api.example.com', // Replace with your API base URL
        })

        // You can add interceptors here if needed
        api.interceptors.request.use(
            (config) => {
                // Modify request config if needed
                return config
            },
            (error) => {
                return Promise.reject(error)
            }
        )

        api.interceptors.response.use(
            (response) => {
                return response
            },
            (error) => {
                return Promise.reject(error)
            }
        )        
    } catch (error) {
        console.error('Error setting up Axios plugin:', error);
        const api = null;
    }


})
