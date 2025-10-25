import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { checkout } = apiRoutes;

export const orderAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    addOrderCheckout: builder?.mutation({
      query: (body) => ({
        url: checkout?.order_checkout,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['order'],
    }),
  }),
});

export const {
  // Order files list
  useAddOrderCheckoutMutation,
} = orderAPI;
