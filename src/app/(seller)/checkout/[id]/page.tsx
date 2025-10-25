'use client';

import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import CheckoutPageWrapper from '../components';
import { useGetProfileDetailsQuery } from '@/services/user';
import { useViewOrderByIdQuery } from '@/services/order';
import { useParams } from 'next/navigation';
import Spinner from '@/components/ui/spinner';

const pageHeader = {
  title: 'Checkout',
  breadcrumb: [
    {
      name: 'Home',
    },

    {
      name: 'Checkout',
    },
  ],
};

export default function CheckoutPage() {
  const params = useParams();
  // API for user profile data
  const { data: userProfileDetail, isLoading: isUserDataLoading } =
    useGetProfileDetailsQuery({});

  // API for orders detail
  const { data, isLoading } = useViewOrderByIdQuery({ orderId: params?.id });

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      {isLoading || isUserDataLoading ? (
        <div className="mt-[-10%] flex h-screen items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : (
        <CheckoutPageWrapper
          userProfileDetail={userProfileDetail}
          orderDetails={data}
        />
      )}
    </>
  );
}
