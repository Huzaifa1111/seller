import { sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import OrderView from '@/app/shared/order';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Order'),
};

export default function OrderDetailsPage({ params }: any) {
  const pageHeader = {
    title: `Order ID #${params?.id}`,
    breadcrumb: [
      {
        href: sellerRoutes?.dashboard,
        name: 'Dashboard',
      },
      {
        href: sellerRoutes?.orders,
        name: 'Orders List',
      },
      {
        name: params?.id,
      },
    ],
  };

  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <OrderView params={params} />
    </>
  );
}
