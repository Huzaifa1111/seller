import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { user } = apiRoutes;

export const userAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getProfileDetails: builder?.query({
      query: () => ({
        url: user?.my_profile,
        method: 'GET',
      }),
      providesTags: ['get_profile'],
    }),

    passwordChange: builder?.mutation({
      query: (body) => ({
        url: user?.password_change,
        method: 'POST',
        body,
      }),
    }),

    updateProfile: builder?.mutation({
      query: (body: any) => ({
        url: user?.profile_update,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['get_profile'],
    }),

    uploadAvatar: builder?.mutation({
      query: (payload: any) => ({
        url: user?.update_avatar,
        method: 'POST',
        body: payload?.formData,
        headers: { type: payload?.type },
      }),
      invalidatesTags: ['get_profile'],
    }),

    addStoreDetails: builder?.mutation({
      query: (body) => ({
        url: user?.add_store_details,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['get_profile'],
    }),

    verifyStoreDetails: builder?.mutation({
      query: (body) => ({
        url: user?.verify_store_details,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['get_profile'],
    }),
  }),
});

export const {
  useGetProfileDetailsQuery,
  usePasswordChangeMutation,
  useUpdateProfileMutation,
  useUploadAvatarMutation,
  useAddStoreDetailsMutation,
  useVerifyStoreDetailsMutation,
} = userAPI;
