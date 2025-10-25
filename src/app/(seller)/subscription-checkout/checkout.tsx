'use client';

import { useMemo } from 'react';
import { sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import { useSearchParams } from 'next/navigation';
import CheckoutPageWrapper from './components';
import { useGetProfileDetailsQuery } from '@/services/user';
import { useGetCheckoutSubscriptionPlanQuery } from '@/services/subscriptions';
import { useAllSubscriptionListsQuery } from '@/services/subscriptions';
import Spinner from '@/components/ui/spinner';

const pageHeader = {
  title: 'Checkout',
  breadcrumb: [
    {
      name: 'Dashboard',
    },
    {
      href: sellerRoutes.subscriptions,
      name: 'Subscriptions',
    },
    {
      name: 'Checkout',
    },
  ],
};

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get('subscription');
  // API for user profile data
  const { data: userProfileDetail, isLoading: isUserDataLoading } =
    useGetProfileDetailsQuery({});
  // API for user profile data
  const {
    data: subscriptionCheckout,
    isLoading: isSubscriptionCheckoutLoading,
  } = useGetCheckoutSubscriptionPlanQuery({});

  // to get Selected Plan
  const {
    data: allSubscriptions,
    isLoading: isSubscriptionLoading,
    isError: isSubscriptionDataError,
  } = useAllSubscriptionListsQuery({});

  // to show dynmic data and update the state when data is loaded from API
  const selectedPlan = useMemo(() => {
    return allSubscriptions?.data?.plans?.data?.find(
      (item: any) => item.id === search
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allSubscriptions]);

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      {isUserDataLoading || isSubscriptionLoading ? (
        <div className="mt-[-10%] flex h-screen items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : (
        <CheckoutPageWrapper
          subscriptionCheckout={subscriptionCheckout?.data}
          userProfileDetail={userProfileDetail}
          selectedPlan={selectedPlan}
        />
      )}
    </>
  );
}
