import { sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import OrderTable from './components/table';
import FileStats from './components/file-stats';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Orders'),
};

const pageHeader = {
  title: 'Orders',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      href: sellerRoutes.orders,
      name: 'Orders',
    },
    {
      name: 'List',
    },
  ],
};

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      ></PageHeader>
      <FileStats className="mb-6 @5xl:mb-8 @7xl:mb-11" />
      <OrderTable />
    </>
  );
}
