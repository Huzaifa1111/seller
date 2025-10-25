'use client';

import { useParams } from 'next/navigation';
import ProductDetailsDescription from '@/app/shared/ecommerce/product/product-details-description';
import ProductDetailsGallery from '@/app/shared/ecommerce/product/product-details-gallery';
import ProductDetailsSummery from '@/app/shared/ecommerce/product/product-details-summery';
import { useGetSingleProductDetailQuery } from '@/services/products';
import ListingCard from '@/app/(seller)/products/components/product-classic-card';
import { Title, Text } from '@/components/ui/text';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Axios from 'axios';
import NotFound from '@/app/(seller)/products/[slug]/not-found';
import Spinner from '@/components/ui/spinner';

export default function ProductDetails() {
  const params: any = useParams();
  const [selectedVariation, setSelectedVariation]: any = useState({});
  // get API call to get all details of product
  const { data, isLoading: isProductDataLoading } =
    useGetSingleProductDetailQuery({
      page: params.slug,
    });
  // download record API
  // handler to delete record
  const onDownloadFile = async () => {
    // API call
    const payload = {
      productId: data?.data?.details?._id,
      variation: selectedVariation?.variation
        ? selectedVariation?.variation
        : '',
      subVariation: selectedVariation?.subVariationSlug
        ? selectedVariation?.subVariationSlug
        : '',
    };
    Axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/seller/products/download-product-order-file`,
      payload
    )
      .then((response: any) => {
        var blob = new Blob([response?.data, 'csv'], {
          type: 'text/csv;charset=utf-8',
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = `${data?.data?.details?._id}.csv`;
        document.body.appendChild(a);
        a.click();
      })
      .catch((error: any) => {
        toast.error(<Text as="b">{error?.response?.data?.message}</Text>);
      });
  };
  return (
    <div>
      <div>
        {/* loader */}
        {isProductDataLoading ? (
          <div className="mt-[-10%] flex h-screen items-center justify-center">
            <Spinner className="h-32 w-32" />
          </div>
        ) : data?.error || data === undefined ? (
          <NotFound />
        ) : (
          <div>
            <div className="flex flex-col lg:flex-row">
              <div className="container @3xl:pe-10 lg:mb-10">
                <ProductDetailsGallery data={data?.data?.details} />
              </div>
              <div className="container lg:pl-10">
                <ProductDetailsSummery
                  selectedVariation={selectedVariation}
                  setSelectedVariation={setSelectedVariation}
                  data={data?.data?.details}
                  onDownloadFile={onDownloadFile}
                />
              </div>
            </div>
            <ProductDetailsDescription data={data?.data?.details} />
            {data?.data?.relatedProducts?.length !== 0 && (
              <div>
                <header className="mb-4 flex items-center justify-between">
                  <Title as="h3" className="font-semibold">
                    Similar Products
                  </Title>
                </header>
                <div className="grid grid-cols-1 gap-x-5 gap-y-6 pt-2 @xl:gap-x-7 @xl:gap-y-9 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4">
                  {data?.data?.relatedProducts?.map(
                    (product: any, index: any) => (
                      <ListingCard
                        key={`filterProduct-${index}`}
                        product={product}
                      />
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
