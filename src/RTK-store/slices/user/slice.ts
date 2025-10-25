import { createSlice } from '@reduxjs/toolkit';
import { handleStoreDetails } from './reducers';

const initialState = {
  storeDetails: null,
};

const naxiSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setStoreDetails: handleStoreDetails,
  },
});

export const { setStoreDetails } = naxiSlice.actions;
export default naxiSlice.reducer;
