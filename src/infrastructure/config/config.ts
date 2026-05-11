// src/infrastructure/config/config.ts

export const config = {
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com',
    endpoints: {
      login: '/auth/login',
      logout: '/auth/logout',
      user: '/auth/user',
      refresh: '/auth/refresh',
    },
    timeout: 10000, // 10 segundos
  },
  auth: {
    tokenKey: 'auth_token',
    userKey: 'auth_user',
    expiresInMins: 30,
  },
} as const;

export type Config = typeof config;
