import {  sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import Checkout from './checkout';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Subscription Checkout'),
};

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
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <Checkout />
    </>
  );
}
