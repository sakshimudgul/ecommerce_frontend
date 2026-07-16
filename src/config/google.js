export const GOOGLE_CONFIG = {
  clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  scope: 'profile email',
  redirectUri: `${import.meta.env.VITE_APP_URL}/auth/callback`,
};