'use client';

import cn from '@/utils/class-names';
import AvatarCard from '@/components/ui/avatar-card';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';

export default function OrderSummery({
  className,
  subscriptionCheckout,
  selectedPlan,
  loader,
}: {
  className?: string;
  subscriptionCheckout?: any;
  selectedPlan?: any;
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
        <div className="flex justify-between rounded-tl-lg rounded-tr-lg border-b border-gray-200 py-4">
          <div
            className={cn(
              'group relative flex w-full items-center justify-between'
            )}
          >
            <div className="flex w-full items-center pe-3">
              <AvatarCard
                src={selectedPlan?.featuredImage ?? ''}
                name={selectedPlan?.name ?? 'N/A'}
                description={`Price: ${selectedPlan.price} AED/Month`}
              />
              <div className="ps-3">
                <div className="text-gray-500"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="flex items-center justify-between py-4 text-base font-bold text-gray-1000">
            Total
            <Text>{selectedPlan.price} AED/Month</Text>
          </div>
          <Button
            disabled={
              subscriptionCheckout?.paymentMethods?.length === 0 || loader
            }
            type="submit"
            className="mt-3 w-full text-base @md:h-12 dark:bg-gray-100 dark:text-white dark:active:bg-gray-100"
          >
            {subscriptionCheckout?.paymentMethods?.length !== 0
              ? 'Confirm Payment'
              : 'Please Add Payment Method'}
          </Button>
        </div>
      </div>
    </div>
  );
}
