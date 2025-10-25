'use client';

import { useParams } from 'next/navigation';
import cn from '@/utils/class-names';
import AvatarCard from '@/components/ui/avatar-card';
import { Button } from '@/components/ui/button';
import { toCurrency } from '@/utils/to-currency';
import { Title, Text } from '@/components/ui/text';
import Spinner from '@/components/ui/spinner';
import { LoaderIcon } from 'react-hot-toast';
import { Loader } from '@/components/ui/loader';

export default function OrderSummery({
  className,
  orderDetails,
  loader,
}: {
  className?: string;
  orderDetails?: any;
  loader?: any;
}) {
  return (
    <div
      className={cn(
        'sticky top-24 mt-8 @5xl:col-span-4 @5xl:mt-0 @6xl:col-span-3 2xl:top-28',
        className
      )}
    >
      <Title as="h4" className="mb-3 font-semibold">
        Your Order
      </Title>
      <div className="rounded-lg border border-gray-200 p-4 @xs:px-6 @5xl:rounded-none @5xl:border-none @5xl:px-0">
        {orderDetails?.data?.products?.map((item: any, index: any) => (
          <div
            className="flex justify-between rounded-tl-lg rounded-tr-lg border-b border-gray-200 py-4"
            key={index}
          >
            <div
              className={cn(
                'group relative flex w-full items-center justify-between'
              )}
            >
              <div className="flex w-full items-center pe-3">
                <AvatarCard
                  src={item.featuredImage ?? ''}
                  name={item?.title ?? 'N/A'}
                  description={`Price: ${
                    item?.salePrice === 0
                      ? item?.price + ' x ' + item?.qty
                      : item?.salePrice + ' x ' + item?.qty
                  }`}
                />
                <div className="ps-3">
                  <div className="text-gray-500"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="pt-4 @xl:pt-6">
          <div className="mb-4 flex items-center justify-between last:mb-0">
            Subtotal
            <Text as="span" className="font-medium text-gray-900">
              {orderDetails?.data?.totalAmount +
                ' ' +
                (orderDetails?.data?.currency
                  ? orderDetails?.data?.currency?.toUpperCase()
                  : 'AED')}
            </Text>
          </div>
          <div className="mb-4 flex items-center justify-between last:mb-0">
            Tax
            <Text as="span" className="font-medium text-gray-900">
              0.00 AED
            </Text>
          </div>
          {/* <div className="mb-4 flex items-center justify-between last:mb-0">
            Shipping
            <Text as="span" className="font-medium text-gray-900">
              {toCurrency(0)}
            </Text>
          </div> */}
          <div className="flex items-center justify-between border-t border-gray-200 py-4 text-base font-bold text-gray-1000">
            Total
            <Text>
              {orderDetails?.data?.totalAmount +
                ' ' +
                (orderDetails?.data?.currency
                  ? orderDetails?.data?.currency?.toUpperCase()
                  : 'AED')}
            </Text>
          </div>
          <Button
            type="submit"
            className="mt-3 w-full text-base @md:h-12 dark:bg-gray-100 dark:text-white dark:active:bg-gray-100"
            disabled={loader}
          >
            {!loader ? 'Place Order' : <Loader color={'primary'} />}
          </Button>
        </div>
      </div>
    </div>
  );
}
