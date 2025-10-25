import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  storeDetails: null,
};

const naxiSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setStoreDetails: (state, action) => {
      state.storeDetails = action.payload;
    },
  },
});

export const { setStoreDetails } = naxiSlice.actions;
export default naxiSlice.reducer;
