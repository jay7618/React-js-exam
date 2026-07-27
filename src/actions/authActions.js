// Action Types
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGOUT = 'LOGOUT';

// Action Creators
export const loginSuccess = (user) => ({
  type: LOGIN_SUCCESS,
  payload: user
});

export const logout = () => ({
  type: LOGOUT
});

// Thunks
export const login = (username, password) => {
  return (dispatch) => {
    const trimmedUsername = username?.trim();
    const trimmedPassword = password?.trim();

    // Simple authentication for demo
    if (trimmedUsername === 'admin' && trimmedPassword === 'admin123') {
      const user = { username: trimmedUsername, email: 'admin@example.com' };
      localStorage.setItem('user', JSON.stringify(user));
      dispatch(loginSuccess(user));
      return true;
    }
    return false;
  };
};

export const logoutUser = () => {
  return (dispatch) => {
    localStorage.removeItem('user');
    dispatch(logout());
  };
};