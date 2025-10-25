'use client';

import PageHeader from '@/app/shared/page-header';
import { sellerRoutes } from '@/config/routes';
import { useViewProductByIdQuery } from '@/services/products';
import CreateEditProduct from '../../components/create-edit';

const pageHeader = {
  title: 'Edit Product',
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
      name: 'Edit',
    },
  ],
};

export default function EditProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const { data, isLoading } = useViewProductByIdQuery(
    { productId: params?.slug },
    { skip: !params?.slug }
  );

  const editDefaultValuesHandler = (data: any) => {
    let defaultValues: any = [];
    data?.data?.variations?.length > 0
      ? data?.data?.variations?.map((item: any) => {
          item?.subVariations?.map((selectedSubOptions: any) => {
            return defaultValues?.push({
              ...item,
              selectedSubVariations: selectedSubOptions,
            });
          });
        })
      : [];
    return defaultValues;
  };

  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader?.breadcrumb}
      />
      {!isLoading && (
        <CreateEditProduct
          slug={params?.slug}
          product={{
            ...data?.data,
            variations: editDefaultValuesHandler(data),
          }}
        />
      )}
    </>
  );
}
