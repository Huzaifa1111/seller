import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';

const { subscriptions } = apiRoutes;

const tag = ['ALL_PLAN_SUBSCRIPTIONS'];

export const orderAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    allSubscriptionLists: builder.query({
      query: (params: any) => ({
        url: subscriptions?.get_all_subscriptions,
        method: 'GET',
      }),
    }),
    getCheckoutSubscriptionPlan: builder.query({
      query: (params: any) => ({
        url: subscriptions?.get_checkout_subscriptions,
        method: 'GET',
      }),
      providesTags: tag,
    }),
    getSubscriptionHistory: builder.query({
      query: (params: any) => ({
        url: subscriptions?.get_subscriptions_history,
        method: 'GET',
        params,
      }),
      providesTags: tag,
    }),
    createCustomerPaymentMethod: builder?.mutation({
      query: (body) => ({
        url: subscriptions?.create_customer_payment_method,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    createSubscription: builder?.mutation({
      query: (body) => ({
        url: subscriptions?.create_subscription,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    cancelSubscription: builder?.mutation({
      query: (body) => ({
        url: subscriptions?.cancel_subscription,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    deletePaymentMethod: builder?.mutation({
      query: (body) => ({
        url: subscriptions?.delete_payment_method,
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
  }),
});

export const {
  // Order files list
  useAllSubscriptionListsQuery,
  useGetSubscriptionHistoryQuery,
  useGetCheckoutSubscriptionPlanQuery,
  useCreateCustomerPaymentMethodMutation,
  useCreateSubscriptionMutation,
  useCancelSubscriptionMutation,
  useDeletePaymentMethodMutation,
} = orderAPI;
