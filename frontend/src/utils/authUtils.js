import Cookies from 'js-cookie';

const AUTH_TOKEN_KEY = 'authToken';
const USER_KEY = 'user';

export const authUtils = {
  setToken: (token) => {
    Cookies.set(AUTH_TOKEN_KEY, token, { expires: 7 });
  },

  getToken: () => {
    return Cookies.get(AUTH_TOKEN_KEY);
  },

  removeToken: () => {
    Cookies.remove(AUTH_TOKEN_KEY);
  },

  setUser: (user) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getUser: () => {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  removeUser: () => {
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated: () => {
    return !!Cookies.get(AUTH_TOKEN_KEY);
  },

  logout: () => {
    authUtils.removeToken();
    authUtils.removeUser();
    window.location.href = '/login';
  }
};
