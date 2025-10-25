import { createSlice } from '@reduxjs/toolkit';
 

const initialState = {
  walletDetails: null,
};

const naxiSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWalletDetails: (state, action) => {
        state.walletDetails = action.payload;
      },
  },
});

export const { setWalletDetails } = naxiSlice.actions;
export default naxiSlice.reducer;
