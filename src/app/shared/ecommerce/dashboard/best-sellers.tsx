'use client';

import Image from 'next/image';
import { Text } from '@/components/ui/text';
import WidgetCard from '@/components/cards/widget-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { sellerRoutes } from '@/config/routes';
import { LoadingSpinner } from '@/components/ui/file-upload/product-upload-zone';
import { LoaderIcon } from 'react-hot-toast';
import Spinner from '@/components/ui/spinner';

export default function BestSellers({
  className,
  topSellingProducts,
  loader,
}: {
  className?: string;
  topSellingProducts?: any;
  loader?: any;
}) {
  return (
    <WidgetCard
      title={'Top Selling Products'}
      action={
        <Link href={sellerRoutes?.products}>
          <Button variant="text" className="whitespace-nowrap underline">
            View All
          </Button>
        </Link>
      }
      descriptionClassName="mt-1 flex items-center [&_.react-datepicker-wrapper]:w-full [&_.react-datepicker-wrapper]:max-w-[228px] text-gray-500"
      className={className}
    >
      {loader ? (
        <div className="flex h-full items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : topSellingProducts?.length > 0 ? (
        <div className="custom-scrollbar -me-2 mt-[18px] grid max-h-[460px] gap-4 overflow-y-auto @sm:gap-5">
          {topSellingProducts?.map((product: any) => (
            <div
              key={product?.title + product?._id}
              className="flex items-start pe-2"
            >
              <div className="relative me-3 h-11 w-11 shrink-0 overflow-hidden rounded bg-gray-100 @sm:h-12 @sm:w-12">
                <Image
                  src={product?.featuredImage}
                  alt={product?.title}
                  fill
                  sizes="(max-width: 768px) 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex w-full items-start justify-between">
                <div>
                  <Text className="font-lexend text-sm font-medium text-gray-900 dark:text-gray-700">
                    {product?.title}
                  </Text>
                  <Text className="text-gray-500">{product?.brand?.name}</Text>
                </div>
                <Text className="text-gray-500">
                  {
                    product?.salePrice > 0 &&
                    <del className="">
                      {product?.salePrice}
                      {' ' + "AED"}
                    </del>

                  }
                  <br></br>
                  {product?.price} AED
                </Text>


              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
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
      )
      }
    </WidgetCard >
  );
}
