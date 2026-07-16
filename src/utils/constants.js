export const APP_NAME = import.meta.env.VITE_APP_NAME || 'ShopHub';
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:3000';
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const DEFAULT_PAGE_SIZE = parseInt(import.meta.env.VITE_DEFAULT_PAGE_SIZE) || 12;
export const MAX_PAGE_SIZE = parseInt(import.meta.env.VITE_MAX_PAGE_SIZE) || 50;

export const CURRENCY = {
  code: 'USD',
  symbol: '$',
  position: 'before',
};

export const TAX_RATE = 0.10; // 10%
export const SHIPPING_THRESHOLD = 100; // Free shipping over $100
export const SHIPPING_COST = 10;

export const IMAGE_SIZES = {
  thumbnail: 100,
  small: 300,
  medium: 500,
  large: 800,
  full: 1200,
};