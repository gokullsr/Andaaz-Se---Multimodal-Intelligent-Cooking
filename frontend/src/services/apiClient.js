import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env?.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiMessage = error.response?.data?.error?.message

    if (apiMessage) {
      error.message = apiMessage
    } else if (error.code === 'ECONNABORTED') {
      error.message = 'The backend request timed out. Please try again.'
    } else if (error.request) {
      error.message = 'Could not reach the backend. Check that the API is running.'
    }

    return Promise.reject(error)
  },
)

export function getApiErrorMessage(error) {
  return error?.message || 'Something went wrong. Please try again.'
}

export default apiClient
