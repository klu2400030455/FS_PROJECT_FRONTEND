export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const USER_ROLES = {
  CUSTOMER: 'customer',
  ARTISAN: 'artisan',
  ADMIN: 'admin',
  CONSULTANT: 'consultant'
};

export const PRODUCT_CATEGORIES = [
  'basketry',
  'pottery',
  'textiles',
  'woodwork',
  'jewelry'
];

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled'
];
