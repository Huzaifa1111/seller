'use client';

import { getColumns } from './columns';
import { useCallback, useState, useMemo } from 'react'; 
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import { Button, Input } from 'rizzui';
import FilterElement from './filter-element';
import WidgetCard from '@/components/cards/widget-card';
import { useTable } from '@/hooks/use-table';
import { useColumn } from '@/hooks/use-column';
import ControlledTable from '@/components/controlled-table'; 
import { useGetAllTransactionsQuery } from '@/services/wallet';
import { useSelector } from 'react-redux';
import WithdrawlRequestModal from '@/app/shared/components/withdrawl-request-modal/WithdrawlRequestModal';
import { useModal } from '@/app/shared/modal-views/use-modal';
 
 

const filterState = {
  date: [null, null],
  status: '',
};

export const handlebrandDataFormate = (item: any) => ({
  refOrder: item.refOrder,
});


function isValidId(id:string) {
  // Check if the ID is a string of 12 bytes
  const is12Bytes = typeof id === 'string' && id.length === 12;

  // Check if the ID is a string of 24 hex characters
  const is24HexChars = /^[a-fA-F0-9]{24}$/.test(id);

  return is12Bytes || is24HexChars;
}

export default function TransactionHistoryTable({
  className,
  sellerId
}: {
  className?: string;
  sellerId?:any
}) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');

  const state = useSelector((state: any) => state?.wallet)

 
  const { openModal } = useModal();

  let query: any= {searchKeyword, limit:pageSize, page}

  const { data }: any = useGetAllTransactionsQuery(query);
  const transactionData :any = data?.data?.data || []

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback((id: string) => {
    handleDelete(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const {
    isLoading,
    isFiltered,
    tableData,
    currentPage,
    totalItems,
    handlePaginate,
    filters,
    updateFilter,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
    handleReset,
  } = useTable(transactionData, pageSize, filterState);

  const columns = useMemo(
    () =>
      getColumns({
        data: transactionData,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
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
    <WidgetCard
      className={className}
      headerClassName="mb-6 items-center gap-2"
      actionClassSName="w-full ps-0 items-center "
      titleClassName="w-[11ch]"
      title="Transactions"
      action={
        <div className=" flex md:flex-row w-full items-center flex-col gap-4">
          

          {/* {state?.walletDetails?.unlockedAmount > 0 && <Button variant='solid' className='items-center md:w-60 mt-0'>Withdraw Amount</Button>} */}

           <Button variant='solid' className='items-center md:w-60 mt-0'
           onClick={()=>
            openModal({
            view: (
              <WithdrawlRequestModal/>
            ),
            customSize: '600px',
          })}
           >Withdraw Amount</Button>

          <div className='flex w-full flex-col flex-row-reverse items-center  justify-end gap-3 @[35rem]:flex-row @[57rem]:mt-0'>
          <FilterElement
            isFiltered={isFiltered}
            filters={filters}
            updateFilter={updateFilter}
            handleReset={handleReset}
          />
          <Input
            className="w-full @[35rem]:w-auto @[70rem]:w-80 "
            type="search"
            inputClassName="h-9"
            placeholder="Search for user details..."
            value={searchTerm}
            onClear={() => handleSearch('')}
            onChange={(event) => handleSearch(event.target.value)}
            clearable
            prefix={<PiMagnifyingGlassBold className="h-4 w-4" />}
          />
          </div>
        </div>
      }
    >
      <ControlledTable
        variant="modern"
        data={transactionData}
        isLoading={isLoading}
        showLoadingText={true}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: totalItems,
          current: currentPage,
          onChange: (page: number) => handlePaginate(page),
        }}
        className="-mx-5 lg:-mx-7"
      />
    </WidgetCard>
  );
}
