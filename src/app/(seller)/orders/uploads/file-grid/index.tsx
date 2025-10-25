'use client';

import Spinner from '@/components/ui/spinner';
import Pagination from '@/components/ui/pagination';
// import { fileGridData } from '@/data/file-grid-data';
import FileFilters from '@/app/(seller)/orders/uploads/file-filters';
import { useGrid } from './use-grid';
import Grid from './grid';
import Image from 'next/image';

export default function FileGrid({
  data,
  pageSize,
  setCurrentPage,
  currentPage,
  filesListsOrder,
  isOrdersDataLoading,
  deleteOrderFileHandler,
  selectedId,
  setSelectedStatus,
  downloadFileHandler,
  selectedStatus,
}: any) {
  const { paginatedData, searchTerm, handleSearch } = useGrid(data, pageSize);

  if (isOrdersDataLoading) {
    return (
      <div className="grid h-32 flex-grow place-content-center items-center">
        <Spinner size="xl" />
      </div>
    );
  }
  return (
    <>
      <FileFilters
        onSearch={handleSearch}
        searchTerm={searchTerm}
        setSelectedStatus={setSelectedStatus}
        selectedStatus={selectedStatus}
      />
      {paginatedData?.length === 0 ? (
        <div className="flex h-screen w-full justify-center pt-20">
          <Image
            fill
            priority
            src={'/noData.png'}
            // placeholder={"blur"}
            blurDataURL={'/noData.png'}
            alt={'no Data'}
            sizes=""
            className="!relative !h-[200px] !w-[200px]"
          />
        </div>
      ) : (
        <Grid
          data={paginatedData}
          onDeleteItem={deleteOrderFileHandler}
          selectedId={selectedId}
          downloadFileHandler={downloadFileHandler}
        />
      )}
      {Object.keys(filesListsOrder).length !== 0 &&
        filesListsOrder?.data !== undefined &&
        filesListsOrder?.data?.length !== 0 && (
          <div className="mt-8 flex items-center justify-center pe-4 ps-5 pt-6 sm:justify-between lg:mt-12 lg:pe-0 lg:ps-0">
            <div className="hidden text-gray-500 sm:inline-flex">
              {currentPage} of {filesListsOrder?.totalPages} pages
            </div>
            <Pagination
              total={filesListsOrder?.totalCount}
              current={currentPage}
              pageSize={pageSize}
              defaultCurrent={1}
              showLessItems={true}
              onChange={(page: number) => setCurrentPage(page)}
              prevIconClassName="py-0 text-gray-500 !leading-[26px]"
              nextIconClassName="py-0 text-gray-500 !leading-[26px]"
            />
          </div>
        )}
    </>
  );
}
