import { routes, sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import ProductDetails from '@/app/shared/ecommerce/product/product-details';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Product Details'),
};

export default function ProductDetailsPage({ params }: any) {
  const pageHeader = {
    title: 'Product',
    breadcrumb: [
      {
        href: sellerRoutes.dashboard,
        name: 'Dashboard',
      },
      {
        href: sellerRoutes.products,
        name: 'Products',
      },
      {
        name: params.slug,
      },
    ],
  };
  return (
    <>
      <div className="px-2 md:px-0">
        <PageHeader
          title={pageHeader.title}
          breadcrumb={pageHeader.breadcrumb}
        />
        <ProductDetails />
      </div>
    </>
  );
}
