'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTable } from '@/hooks/use-new-table';
import { Button } from '@/components/ui/button';
import { useColumn } from '@/hooks/use-column';
import { getColumns } from './columns';
import FileFilters from '../file-filters';

import ControlledTable from '@/components/controlled-table';
const TableFooter = dynamic(() => import('@/app/shared/table-footer'), {
  ssr: false,
});

export default function FileListTable({
  className,
  data = [],
  filesListsOrder,
  pageSize,
  setCurrentPage,
  currentPage,
  isOrdersDataLoading,
  deleteOrderFileHandler,
  selectedId,
  setSelectedStatus,
  downloadFileHandler,
  setSelectedId,
  selectedStatus,
  openModal,
}: {
  className?: string;
  data: any;
  filesListsOrder: any;
  pageSize: any;
  setCurrentPage: any;
  currentPage: any;
  isOrdersDataLoading: any;
  deleteOrderFileHandler: any;
  selectedId: any;
  setSelectedStatus: any;
  downloadFileHandler: any;
  setSelectedId: any;
  selectedStatus: any;
  openModal: any;
}) {
  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = (id: string) => {
    // handleDelete(id);
    deleteOrderFileHandler(id);
  };

  // pagination handler
  const handlePaginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const {
    // isLoading,
    tableData,
    // currentPage,
    // totalItems,
    // handlePaginate,
    filters,
    updateFilter,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    setSelectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
  } = useTable(data, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
        selectedId,
        downloadFileHandler,
        setSelectedId,
        openModal,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      onDeleteItem,
      handleRowSelect,
      handleSelectAll,
    ]
  );

  const { visibleColumns } = useColumn(columns);
  return (
    <div className={className}>
      <FileFilters
        filters={filters}
        updateFilter={updateFilter}
        onSearch={handleSearch}
        searchTerm={searchTerm}
        setSelectedStatus={setSelectedStatus}
        selectedStatus={selectedStatus}
      />
      <ControlledTable
        isLoading={isOrdersDataLoading}
        // isLoading={isLoading}
        showLoadingText={true}
        data={tableData}
        // @ts-ignore
        columns={visibleColumns}
        scroll={{ x: 1300 }}
        variant="modern"
        tableLayout="fixed"
        rowKey={(record) => record.id}
        paginatorOptions={{
          pageSize,
          total: filesListsOrder !== null ? filesListsOrder?.totalCount : 1,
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
              {selectedRowKeys.length > 1 ? 'Files' : 'File'}
            </Button>
          </TableFooter>
        }
      />
    </div>
  );
}
