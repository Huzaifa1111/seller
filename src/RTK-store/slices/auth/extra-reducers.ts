export type TAuthSlice = {
  accessToken: string | null;
  refreshToken: string | null;
  user?: any;
};

export const loginSuccess = (state: TAuthSlice, action: any) => {
  const { access_token, refresh_token, ...user } = action?.payload?.data;
  state.accessToken = access_token;
  state.refreshToken = refresh_token;
  state.user = user;
};

export const registerSuccess = (state: TAuthSlice, action: any) => {
  const data = action?.payload?.data;
  state.accessToken = data?.access_token;
  state.refreshToken = data?.refreshToken;
};
