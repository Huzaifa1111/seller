const initialState = {
  storeDetails: null,
};

export const handleStoreDetails = (state: any, action: any) => {
  state.storeDetails = action.payload;
};
