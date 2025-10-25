import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/page-header';
import { sellerRoutes } from '@/config/routes';
import CreateEditProduct from '../components/create-edit';

export const metadata = {
  ...metaObject('Create Product'),
};

const pageHeader = {
  title: 'Create Product',
  breadcrumb: [
    {
      href: sellerRoutes?.dashboard,
      name: 'Dashboard',
    },
    {
      href: sellerRoutes?.products,
      name: 'Products List',
    },
    {
      name: 'Create',
    },
  ],
};

export default function CreateProductPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />
      <CreateEditProduct />
    </>
  );
}
