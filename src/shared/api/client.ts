import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';

const BASE_URL = 'https://api.com';

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request logger
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (__DEV__) {
      console.log(
        `[API REQUEST] ${config.method?.toUpperCase()} ${config.url}`,
      );
    }
    return config;
  },
  error => Promise.reject(error),
);

/**
 * Response interceptor
 * Нормализует ошибки и делает retry для сетевых проблем
 */
apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = error.config as any;

    if (!config) {
      return Promise.reject(error);
    }

    if (!error.response && config.__retryCount < 2) {
      config.__retryCount = config.__retryCount || 0;
      config.__retryCount += 1;

      const delay = 500 * config.__retryCount;

      await new Promise(res => setTimeout(() => res(1), delay));

      return apiClient(config);
    }

    if (__DEV__) {
      console.warn('[API ERROR]', error.response?.data || error.message);
    }

    return Promise.reject(error);
  },
);
