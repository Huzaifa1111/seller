'use client';

import { useCallback, useMemo, useState } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import toast from 'react-hot-toast';
import {
  useDeleteProductMutation,
  useGetProductsQuery,
} from '@/services/products';
import { useTable } from '@/hooks/use-table';
import dynamic from 'next/dynamic';
import {
  handleAppendParams,
  handleProductDataFormate,
  handleResetParams,
} from './filter-methods';
import FilterDrawerView from './header/drawer-view';

const TableFooter = dynamic(() => import('@/app/shared/table-footer'), {
  ssr: false,
});

export default function ProductsTable({
  isPremium = false,
  isSellerProduct,
}: {
  isPremium?: boolean;
  isSellerProduct?: boolean;
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filters, setFilters] = useState<any>({});
  const [selectedCategories, setSelectedCategories] = useState<any>([]);

  const handleSearch = (value: string) => {
    setQueryParams((prev) => ({ ...prev, searchKeyword: value }));
    setSearchKeyword(value);
  };

  const [queryParams, setQueryParams] = useState({
    searchKeyword,
    limit: pageSize,
    isPremium,
    'seller-products': isSellerProduct,
    page,
  });

  const { data, isLoading }: any = useGetProductsQuery(queryParams);
  // const isLoading = false;
  const handleApplyFilter = () => {
    setQueryParams((prev) => ({
      ...prev,
      ...handleAppendParams(filters, selectedCategories),
    }));
  };

  const handleResetFilter = () => {
    setFilters({});
    setSelectedCategories([]);
    setQueryParams((prev: any) => ({ ...handleResetParams(prev) }));
  };

  const [handleDelete] = useDeleteProductMutation();

  const productData: any =
    data?.data?.data?.map?.((product: any) =>
      handleProductDataFormate(product)
    ) || [];
  const onDeleteItem = useCallback(async (id: string) => {
    try {
      await handleDelete?.({ _id: id })?.unwrap?.();
      toast?.success(`Product Deleted Successfully!`);
    } catch (error: any) {
      toast?.error(error?.data?.message);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    setSelectedRowKeys,
  } = useTable(productData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: productData,
        checkedItems: selectedRowKeys,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRowKeys, onDeleteItem, handleRowSelect, handleSelectAll]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={productData}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: data?.data?.totalCount,
          current: page,
          onChange: (page: number) => setPage(page),
        }}
        filterElement={
          <FilterDrawerView
            selectedOption={filters}
            setSelectedOption={setFilters}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
        }
        filterOptions={{
          handleApplyFilter,
          handleResetFilter,
          searchTerm: searchKeyword,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event?.target?.value);
          },
          hasSearched: !!searchKeyword?.length,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
        tableFooter={false}
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}
