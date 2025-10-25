export const initialState = {
    walletDetails: null,
  };
  
  export const handleWalletInfo = (state: any, action: any) => {
    state.walletDetails = action.payload;
  };
  