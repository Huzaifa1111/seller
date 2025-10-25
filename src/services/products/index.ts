import { apiRoutes } from '@/consts/api-routes';
import { baseAPI } from '@/services/base-api';
const { products } = apiRoutes;
const tag = ['SELLER_PRODUCTS'];
export const orderAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params: any) => {
        return {
          url: products?.get_all_my_products,
          params,
        };
      },
      providesTags: tag,
    }),
    //
    getProductsCreation: builder.query({
      query: (params: any) => {
        return {
          url: products?.get_my_products_creation,
          params,
          method: 'GET',
        }
      },
    }),
    viewProductById: builder.query({
      query: (params) => ({ url: products?.view_by_id_products, params }),
      providesTags: tag,
    }),
    createProduct: builder.mutation({
      query: (newProduct) => ({
        url: products?.create_products,
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: tag,
    }),
    updateProduct: builder.mutation({
      query: (updatedProduct) => ({
        url: products?.update_products,
        method: 'PATCH',
        body: updatedProduct,
      }),
      invalidatesTags: tag,
    }),
    // products API
    getAllProductLists: builder?.mutation({
      query: (body) => {
        return {
          url: `${products?.get_products}`,
          method: 'POST',
          body,
        };
      },
    }),

    allFiltersDataList: builder?.query({
      query: (params: any) => {
        return {
          url: products?.get_filters_data,
          params,
          method: 'GET',
        }
      },
    }),

    // get single
    getSingleProductDetail: builder?.query({
      query: (arg: any) => {
        const { page } = arg;
        return {
          url: `${products?.get_single_products + page}`,
          method: 'GET',
        };
      },
    }),
    // get my product single record
    getMyProductSingleDetail: builder?.query({
      query: (arg) => {
        const { page } = arg;
        return {
          url: `${products?.get_my_product_details + page}`,
          method: 'GET',
        };
      },
    }),
    // download product order details
    downloadProductCsvData: builder?.mutation({
      query: (body) => {
        return {
          url: `${products?.download_product_csv_data}`,
          method: 'POST',
          body,
        };
      },
    }),
    // download product order details
    deleteProduct: builder.mutation({
      query: (body) => ({
        url: products?.delete_products,
        method: 'Post',
        body,
      }),
      invalidatesTags: tag,
    }),
  }),
});

export const {
  // Order files list
  useGetProductsQuery,
  useViewProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useGetAllProductListsMutation,
  useGetSingleProductDetailQuery,
  useGetMyProductSingleDetailQuery,
  useDownloadProductCsvDataMutation,
  useAllFiltersDataListQuery,
  useDeleteProductMutation,
  useGetProductsCreationQuery,
} = orderAPI;
