'use client';

import Pagination from '@/components/ui/pagination';
import Image from 'next/image';
import ProductListingsCard from './product-classic-card';

export default function ProductsGrid({
  currentPage,
  setCurrentPage,
  pageSize,
  data,
}: any) {
  // pagination handler
  const handlePaginate = (page: any) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <div className="w-full">
        {data?.data?.data === undefined || data?.data?.data?.length === 0 ? (
          <div className="flex h-screen w-full justify-center pt-20">
            <Image
              fill
              priority
              src={'/noData.png'}
              blurDataURL={'/noData.png'}
              alt={'no Data'}
              sizes=""
              className="!relative !h-[200px] !w-[200px]"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-5 gap-y-6 @xl:gap-x-7 @xl:gap-y-9 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4">
            {data?.data?.data?.map((product: any) => (
              <ProductListingsCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
      {/* pagination */}
      {Object.keys(data).length !== 0 &&
        data?.data?.data !== undefined &&
        data?.data?.data?.length !== 0 && (
          <div className="mt-8 flex items-center justify-center pe-4 ps-5 pt-6 sm:justify-between lg:mt-12 lg:pe-0 lg:ps-0">
            <div className="hidden text-gray-500 sm:inline-flex">
              {currentPage} of {data?.data?.totalPages} pages
            </div>
            <Pagination
              total={data?.data?.totalCount}
              current={currentPage}
              pageSize={pageSize}
              defaultCurrent={1}
              showLessItems={true}
              onChange={(page: number) => handlePaginate(page)}
              prevIconClassName="py-0 text-gray-500 !leading-[26px]"
              nextIconClassName="py-0 text-gray-500 !leading-[26px]"
            />
          </div>
        )}
    </div>
  );
}
