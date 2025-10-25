import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { dashboard } = apiRoutes;
export const orderAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats1: builder.query({
      query: (params: any) => ({
        url: dashboard?.dashboard_stats1,
        method: 'GET',
        params,
      }),
    }),
    getDashboardStats2: builder.query({
      query: (params: any) => ({
        url: dashboard?.dashboard_stats2,
        method: 'GET',
        params,
      }),
    }),
  }),
});

export const { useGetDashboardStats1Query, useGetDashboardStats2Query } =
  orderAPI;
