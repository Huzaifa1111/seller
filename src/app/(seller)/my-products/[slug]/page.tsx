import { sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import ProductDetails from '../components/product-details';

export const metadata = {
  ...metaObject('Product Details'),
};

export default function ProductDetailsPage({ params }: any) {
  const pageHeader = {
    title: 'Product',
    breadcrumb: [
      {
        href: sellerRoutes?.dashboard,
        name: 'Dashboard',
      },
      {
        href: sellerRoutes?.myProducts,
        name: 'Products List',
      },
      {
        name: params.slug,
      },
    ],
  };
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      <ProductDetails />
    </>
  );
}
