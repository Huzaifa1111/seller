'use client';

import { useMemo, useState } from 'react';
import { useColumn } from '@/hooks/use-column';
import { getColumns } from './columns';
import { useTable } from '@/hooks/use-new-table';
import ControlledTable from '@/components/controlled-table';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { Button } from '@/components/ui/button';

export default function BillingHistoryTable({
  className,
  data,
  customerId,
  handlePaginate,
  pageSize,
  allTableRecords,
  setLastIndexId,
  setHistoryData,
}: {
  className?: string;
  data: any;
  customerId: any;
  handlePaginate: any;
  pageSize: any;
  allTableRecords: any;
  setLastIndexId: any;
  setHistoryData: any;
}) {
  const { openModal } = useModal();
  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const {
    isLoading,
    tableData,
    sortConfig,
    handleSort,
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
  } = useTable(allTableRecords, pageSize, allTableRecords);

  const columns = useMemo(
    () =>
      getColumns({
        allTableRecords,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onChecked: handleRowSelect,
        handleSelectAll,
        customerId,
        openModal,
        setLastIndexId,
        setHistoryData,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      handleRowSelect,
      handleSelectAll,
      allTableRecords,
    ]
  );
  const { visibleColumns } = useColumn(columns);

  return (
    <div className={className}>
      <ControlledTable
        isLoading={isLoading}
        data={tableData}
        // @ts-ignore
        columns={visibleColumns}
        scroll={{ x: 1300 }}
        variant="modern"
        rowKey={(record) => record.id}
        className="text-sm"
        tableFooter={false}
      />
      {data?.hasMore && (
        <div className="flex w-full justify-center pt-5">
          <Button onClick={() => handlePaginate()}>Load More</Button>
        </div>
      )}
    </div>
  );
}
