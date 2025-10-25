import { apiRoutes } from '@/consts/api-routes';

import { baseAPI } from '@/services/base-api';
const { common } = apiRoutes;

export const commonAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getCountriesList: builder.query({
      query: () => ({
        url: common?.countries,
        method: 'Get',
      }),
    }),
  }),
});

export const { useGetCountriesListQuery } = commonAPI;
