import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';

const { wallet } = apiRoutes;

const tags=['PAYOUT_DETAILS_DATA', 'WALLET_DATA']

export const walletAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({

    //wallet

    getAllTransactions: builder.query({
        query: (params: any) => ({
          url: wallet?.get_all_wallet_transaction,
          method: 'GET',
          params,
        }),
        providesTags: ['WALLET_DATA']
      }),
       
      getTransactionStats: builder.query({
          query: (params:any) => ({
            url: wallet?.get_wallet_transaction_stats,
            method: 'GET',
            params,
          }),
          providesTags: ['WALLET_DATA']
        }),

        //payout details
    getPayoutDetails: builder.query({
      query: (params: any) => ({
        url: wallet?.getPayoutDetails,
        method: 'GET',
        providesTags: ['PAYOUT_DETAILS_DATA'],
      }),
    }),


    getDefaultPayoutDetails: builder.query({
        query: (params: any) => ({
          url: wallet?.get_my_default_payout_details,
          method: 'GET',
          params,
          providesTags: ['PAYOUT_DETAILS_DATA'],
        }),
      }),


   

    addPayoutDetails: builder?.mutation({
        query: (body) => ({
          url: wallet?.payoutDetailsAdd,
          method: 'POST',
          body,
        }),
        invalidatesTags: ['PAYOUT_DETAILS_DATA'],
      }),

      deletePayoutDetails: builder?.mutation({
        query: (body) => ({
          url: wallet?.deletePayoutDetials,
          method: 'POST',
          body,
        }),
        invalidatesTags: ['PAYOUT_DETAILS_DATA'],
      }),


      //wallet


    createWithdrawlReq: builder?.mutation({
        query: (body) => ({
          url: wallet?.create_withdrawl_req,
          method: 'POST',
          body,
        }),
        invalidatesTags: ['WITHDRAWL_REQ_DATA'],
      }),
})

})

export const {
    useAddPayoutDetailsMutation,
    useDeletePayoutDetailsMutation,
    useGetPayoutDetailsQuery,
    useGetDefaultPayoutDetailsQuery,
    useGetAllTransactionsQuery,
    useGetTransactionStatsQuery,
    useCreateWithdrawlReqMutation
  } = walletAPI;