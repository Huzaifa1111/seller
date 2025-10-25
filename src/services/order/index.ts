
import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { order } = apiRoutes;
const tag = ['order'];
const uploadOrderTag = ['UPLOAD_ORDERS'];
export const orderAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (params: any) => ({
        url: order?.order_list,
        method: 'GET',
        params,
      }),
      providesTags: tag,
    }),
    getOrderList: builder?.query({
      query: () => ({
        url: order?.order_list,
        method: 'GET',
      }),
      providesTags: ['order'],
    }),

    getSingleOrder: builder?.query({
      query: () => ({
        url: order?.single_order,
        method: 'GET',
      }),
    }),

    // Fixed trackOrder endpoint
    trackOrder: builder?.query({
      query: (orderNumber) => ({
        url: `${order?.track_order}?orderNumber=${orderNumber}`,
        method: 'GET',
      }),
    }),

    createOrder: builder?.mutation({
      query: (body) => ({
        url: order?.create_order,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['order'],
    }),
    // download invoice
    downloadInvoice: builder?.mutation({
      query: (body) => ({
        url: order?.downlaod_order_invoice,
        method: 'POST',
        body,
      }),
    }),

    updateOrderStatus: builder?.mutation({
      query: (body: any) => ({
        url: order?.update_order_status,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['order'],
    }),
    viewOrderById: builder.query({
      query: (params: any) => ({
        url: 'order/view',
        method: 'GET',
        params,
      }),
    }),
    // order files API
    getAllOrderFilesList: builder?.query({
      query: (arg) => {
        const { page } = arg;
        return {
          url: `${order?.order_file_lists + page}`,
          method: 'GET',
        };
      },
      providesTags: uploadOrderTag,
    }),
    getOrderTracks: builder?.query({
      query: (arg) => {
        const { page } = arg;
        return {
          url: `${order?.order_track_query + page}`,
          method: 'GET',
        };
      },
    }),
    downloadOrderFileList: builder?.mutation({
      query: (body: any) => ({
        url: order?.download_order_file,
        method: 'POST',
        body,
      }),
    }),
    createNewFileOrder: builder?.mutation({
      query: (payload: any) => ({
        url: order?.create_file_order,
        method: 'POST',
        body: payload?.formData,
        headers: { type: payload?.type },
      }),
      invalidatesTags: uploadOrderTag,
    }),
    deleteFileOrder: builder?.mutation({
      query: (requestId) => ({
        url: `/order-files/file/${requestId}`,
        method: 'DELETE',
      }),
      invalidatesTags: uploadOrderTag,
      // invalidatesTags: ['order'],
    }),
    getDownloadFileSample: builder?.query({
      query: () => {
        return {
          url: `${order?.download_file_sample}`,
          method: 'GET',
        };
      },
    }),
    getFilesStats: builder?.query({
      query: () => {
        return {
          url: `${order?.order_file_stats}`,
          method: 'GET',
        };
      },
      providesTags: uploadOrderTag,
    }),
    getOrderStats: builder?.query({
      query: () => {
        return {
          url: `${order?.order_order_stats}`,
          method: 'GET',
        };
      },
      providesTags: uploadOrderTag,
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useDownloadInvoiceMutation,
  useGetOrderTracksQuery,
  useGetOrdersQuery,
  useGetOrderListQuery,
  useGetSingleOrderQuery,
  useTrackOrderQuery,
  useUpdateOrderStatusMutation,
  useViewOrderByIdQuery,
  //   order files list
  useGetAllOrderFilesListQuery,
  useDownloadOrderFileListMutation,
  useGetDownloadFileSampleQuery,
  useGetFilesStatsQuery,
  useGetOrderStatsQuery,
  useCreateNewFileOrderMutation,
  useDeleteFileOrderMutation,
} = orderAPI;
