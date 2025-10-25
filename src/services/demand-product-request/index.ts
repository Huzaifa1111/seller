import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { demandProductRequest } = apiRoutes;
const tag = ['DEMAND_PRODUCT_REQUEST'];
export const userAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getDemandProductRequests: builder?.query({
      query: (arg) => {
        const { page } = arg;
        return {
          url: `demand-product-requests${page}`,
        };
      },
      providesTags: tag,
    }),
    getProductVariations: builder?.query({
      query: (arg) => {
        const { page } = arg;
        return {
          url: `product-variations/get-all${page}`,
        };
      },
    }),
    addDemandProductRequest: builder?.mutation({
      query: (body) => ({
        url: '/demand-product-requests/create',
        method: 'POST',
        body,
      }),
      invalidatesTags: tag,
    }),
    updateDemandProductRequest: builder?.mutation({
      query: (body) => ({
        url: '/demand-product-requests/update-request',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: tag,
    }),
    deleteDemandProductRequest: builder?.mutation({
      query: (requestId) => ({
        url: `/demand-product-requests/${requestId}`,
        method: 'DELETE',
      }),
      invalidatesTags: tag,
    }),
  }),
});

export const {
  useGetDemandProductRequestsQuery,
  useGetProductVariationsQuery,
  useAddDemandProductRequestMutation,
  useUpdateDemandProductRequestMutation,
  useDeleteDemandProductRequestMutation,
} = userAPI;
