export const APP_NAME = 'Sertifikat Boshqaruvchisi'

export const ROUTES = {
  LOGIN: '/kirish',
  MAIN: '/',
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  CERTIFICATES: {
    LIST: '/certificates',
    CREATE: '/certificates',
    UPDATE: (id) => `/certificates/${id}`,
    DELETE: (id) => `/certificates/${id}`,
    DOWNLOAD: (id) => `/certificates/${id}/download`,
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
  },
}

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
}

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
}