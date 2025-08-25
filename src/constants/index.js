export const APP_NAME = 'Ma\'lumotnoma Boshqaruvchisi'

export const ROUTES = {
  LOGIN: '/kirish',
  MAIN: '/',
  STAFF_SEARCH: '/xodim-qidirish',
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  REFERENCES: {
    LIST: '/references',
    CREATE: '/references',
    UPDATE: (id) => `/references/${id}`,
    DELETE: (id) => `/references/${id}`,
    DOWNLOAD: (id) => `/references/${id}/download`,
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
  },
  STAFF: {
    BY_PNFL: '/staff/by-pnfl',
  },
  SALARY: {
    BY_PNFL: '/salary/by-pnfl',
  },
  CREDIT: {
    HISTORY_BY_PNFL: '/credit/by-pnfl/history',
    FORMULA: '/credit/by-pnfl/formula',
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