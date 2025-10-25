'use client';

import { sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import ProductsGrid from './listings';
import dynamic from 'next/dynamic';
import ListingFilters from './listing-filters/listingsFilter';
import { useEffect, useState } from 'react';
import {
  useGetAllProductListsMutation,
  useAllFiltersDataListQuery,
} from '@/services/products';
import { useSearchParams } from 'next/navigation';
import NotFound from '../[slug]/not-found';
import POSProductCategory from './pos-product-category';
import Spinner from '@/components/ui/spinner';

const FilterDrawerView = dynamic(
  () => import('./listing-filters/drawer-view'),
  { ssr: false }
);

const pageHeader = {
  title: 'Products',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      href: sellerRoutes.products,
      name: 'All Products',
    },
  ],
};

export default function RealEstatePage() {
  // states for pagination
  const searchParams: any = useSearchParams();
  const [filterSearchedValue, setFilterSearchedValue] = useState('');
  const searchProduct = searchParams.get('premium') === 'true' ? true : false;
  const [allSelectedFilters, setAllSelectedFilters] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loader, setLoader] = useState(false);
  const [allProducts, setAllProducts]: any = useState({});
  const [pageSize] = useState(16);

  const [getAllProductLists] = useGetAllProductListsMutation();

  const {
    data: allCategories,
    isLoading: isCategoryDataLoading,
    isError: isUserDataError,
  } = useAllFiltersDataListQuery({ isOwnProducts: false, isPremiumProducts: searchProduct });


  const getAllProductListHandler = async (filterPayload?: any) => {
    setLoader(true);
    setAllSelectedFilters(filterPayload);
    let payload: any = {
      page: currentPage,
      limit: pageSize,
      isPremium: searchProduct,
    };
    try {
      payload =
        filterPayload && Object.keys(filterPayload)?.length > 0
          ? { ...filterPayload, ...payload }
          : payload;
      const res = await getAllProductLists(payload)?.unwrap();
      setAllProducts(res);
      setLoader(false);
    } catch (error: any) {
      setLoader(false);
    }
  };

  useEffect(() => {
    getAllProductListHandler();
  }, [currentPage, searchParams.get('premium')]);

  return (
    <div>
      <PageHeader
        title={searchProduct ? 'Premium Products' : pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      />
      {searchProduct && allProducts?.data?.data?.length == 0 ? (
        <></>
      ) : (
        <>
          <div className="block lg:hidden">
            <ListingFilters
              allCategories={allCategories}
              className="mb-6"
              getAllProductListHandler={getAllProductListHandler}
              isCategoryDataLoading={isCategoryDataLoading}
              allSelectedFilters={allSelectedFilters}
            />
          </div>
          <div className="relative mb-6 flex items-center justify-between gap-3 before:absolute before:right-0 before:top-0 before:h-full before:w-9 before:bg-gradient-to-l before:from-gray-0 before:via-gray-0 dark:before:from-gray-50 dark:before:via-gray-50">
            <POSProductCategory
              getAllProductListHandler={getAllProductListHandler}
              allSelectedFilters={allSelectedFilters}
              setAllSelectedFilters={setAllSelectedFilters}
              allCategories={allCategories?.data?.categories}
            />
          </div>
        </>
      )}

      {searchProduct && allProducts?.data?.data?.length === 0 ? (
        <NotFound
          goBack="/subscriptions"
          buttonText="View Subscription plans"
          title={allProducts?.message}
        />
      ) : loader ? (
        <div className="mt-[-10%] flex h-screen w-full items-center justify-center pt-10">
          <Spinner className="h-32 w-32" />
        </div>
      ) : (
        <div className="!relative flex w-full justify-between px-3 md:px-0">
          <div className="sticky top-28 hidden h-[650px] lg:flex  lg:w-[30%] xl:w-[25%] 2xl:h-[900px]">
            <FilterDrawerView
              allSelectedFilters={allSelectedFilters}
              allCategories={allCategories}
              getAllProductListHandler={getAllProductListHandler}
              isCategoryDataLoading={isCategoryDataLoading}
              setFilterSearchedValue={setFilterSearchedValue}
              filterSearchedValue={filterSearchedValue}
            />
          </div>
          <div className="relative w-full px-3 md:px-0 lg:w-[70%] xl:w-[75%]">
            <div className="w-full lg:pl-8">
              <ProductsGrid
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pageSize={pageSize}
                data={allProducts}
                searchProduct={searchProduct}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
