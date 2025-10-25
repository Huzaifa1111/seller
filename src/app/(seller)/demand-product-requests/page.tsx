import { sellerRoutes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/page-header';
import TemplatesTable from './components/table-components/table';
import HeaderAction from './components/header-action';

const pageHeader = {
  title: 'On Demand Product Requests',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      name: 'On Demand Product Requests',
    },
  ],
};

export const metadata = {
  ...metaObject('Demand Product Request'),
};

export default function SupportTemplatesPage() {
  return (
    <div className="px-3 2xl:px-0">
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <HeaderAction title="New Request" />
      </PageHeader>
      <TemplatesTable />
    </div>
  );
}
