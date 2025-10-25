import { combineReducers } from '@reduxjs/toolkit';
import addUserReducer from './slice';
import addWalletReducer from './slices/wallet/slice';
const rootReducer = combineReducers({
  user: addUserReducer,
  wallet: addWalletReducer
});

export default rootReducer;
