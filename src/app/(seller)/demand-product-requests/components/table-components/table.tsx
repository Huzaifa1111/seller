'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { getColumns } from './columns';
import { useTable } from '@/hooks/use-new-table';
import toast from 'react-hot-toast';
import { useColumn } from '@/hooks/use-column';
import { Button } from '@/components/ui/button';
import ControlledTable from '@/components/controlled-table';
import {
  useGetDemandProductRequestsQuery,
  useDeleteDemandProductRequestMutation,
} from '@/services/demand-product-request';

const TableFooter = dynamic(() => import('@/app/shared/table-footer'), {
  ssr: false,
});

export default function SnippetsTable() {
  // const [demandRequests, setDemanRequests]: any = useState({});
  // handler for API cal
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  // delete record API
  const [deleteDemandProductRequest] = useDeleteDemandProductRequestMutation(
    {}
  );
  // API call to get records
  const {
    data,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetDemandProductRequestsQuery({
    page: `?page=${currentPage}&limit=${pageSize}`,
  });

  // state for loader when deleting any record
  const [selectedId, setSelectedId] = useState('');

  // state for view modal
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  // funtion to show view modal
  const handleOrderLinkClick = () => {
    setShowOrderPopup(true);
  };

  // pagination handler
  const handlePaginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // to save data into state for same template format (for search,for checkbox , for listings)
  const demandRequests: any = useMemo(() => {
    let allRecord: any = [];
    if (data) {
      data?.data?.data?.map((item: any) => {
        allRecord.push({
          ...item,
          id: item?._id,
          name: item.title,
          createdAt: new Date(item.createdAt),
          updatedAt: new Date(item.updatedAt),
        });
      });
    }
    return data?.data?.data?.length > 0
      ? {
          ...data?.data,
          data: allRecord,
        }
      : null;
  }, [data]);

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = async (id: any) => {
    setSelectedId(id);
    // API call
    try {
      const res = await deleteDemandProductRequest(id)?.unwrap();
      toast.success(res?.message);
      setSelectedId('');
    } catch (error: any) {
      setSelectedId('');
      toast.error(error?.data?.message);
    }
  };

  const {
    // isLoading,
    isFiltered,
    tableData,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    setSelectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
  } = useTable(isUserDataLoading ? [] : demandRequests?.data, pageSize);

  // snippetsAndTemplates
  const columns = useMemo(
    () =>
      getColumns({
        selectedId,
        data: demandRequests?.data,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
        handleOrderLinkClick,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isUserDataLoading,
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      onDeleteItem,
      handleRowSelect,
      handleSelectAll,
    ]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);
  return (
    <div>
      <ControlledTable
        variant="modern"
        isLoading={isUserDataLoading}
        showLoadingText={true}
        data={isUserDataLoading ? [] : tableData}
        // @ts-ignore
        columns={visibleColumns}
        filterOptions={{
          searchTerm,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event.target.value);
          },
          hasSearched: isFiltered,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
        paginatorOptions={{
          pageSize,
          total: demandRequests !== null ? demandRequests?.totalCount : 1,
          current: currentPage,
          onChange: (page: number) => handlePaginate(page),
        }}
        tableFooter={
          <TableFooter
            isAdmin={false}
            checkedItems={selectedRowKeys}
            handleDelete={(ids: string[]) => {
              setSelectedRowKeys([]);
              handleDelete(ids);
            }}
          >
            <Button size="sm" className="dark:bg-gray-300 dark:text-gray-800">
              Download {selectedRowKeys.length}{' '}
              {selectedRowKeys.length > 1 ? 'Templates' : 'Template'}{' '}
            </Button>
          </TableFooter>
        }
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}
