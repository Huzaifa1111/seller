'use client';

import OrderView from '@/app/shared/order/order-view';
import { useViewOrderByIdQuery } from '@/services/order';
import Spinner from '@/components/ui/spinner';
import NotFound from '@/app/(seller)/products/[slug]/not-found';

export default function OrderDetailsPage({ params }: any) {
  const { data, isLoading } = useViewOrderByIdQuery({ orderId: params?.id });

  return (
    <>
      {isLoading ? (
        <div className="mt-[-10%] flex h-screen items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : data?.error || data === undefined ? (
        <NotFound goBack="/orders" />
      ) : (
        <OrderView orderData={data?.data} />
      )}
    </>
  );
}
