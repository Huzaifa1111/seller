import { routes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import RequestsTable from './components/requests-list/table';
import RequestPageHeader from './components/request-page-header';

export const metadata = {
  ...metaObject('Categories'),
};

const pageHeader = {
  title: 'Categories',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'E-Commerce',
    },
    {
      href: routes.eCommerce.categories,
      name: 'Categories',
    },
    {
      name: 'List',
    },
  ],
};

export default function ProductRequestsPage() {
  return (
    <>
      <RequestPageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
      />
      <RequestsTable />
    </>
  );
}
