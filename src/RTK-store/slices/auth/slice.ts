import { createSlice } from '@reduxjs/toolkit';
import { TAuthSlice, loginSuccess, registerSuccess } from './extra-reducers';
import { setTokens, logout } from './reducers';
import { authAPI } from '@/services/auth';

const initialState: TAuthSlice = {
  accessToken: null,
  refreshToken: null,
  user: {},
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthTokens: setTokens,
    logout,
  },
  extraReducers: (builder) => {
    builder
      //Login Matchers
      .addMatcher(authAPI?.endpoints?.login?.matchFulfilled, loginSuccess)
      //Register Matchers
      .addMatcher(
        authAPI?.endpoints?.registerUser?.matchFulfilled,
        registerSuccess
      );
  },
});

export const { setAuthTokens } = authSlice?.actions;
export default authSlice.reducer;
