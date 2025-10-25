'use client';

import { AdvancedRadio } from '@/components/ui/advanced-radio';
import { Title, Text } from '@/components/ui/text';
import { calculatePercentage } from '@/utils/calculate-percentage';
import { Collapse } from '@/components/ui/collapse';
import { PiCaretDownBold } from 'react-icons/pi';
import cn from '@/utils/class-names';
// import Spinner from '@/components/ui/spinner';
// import { useState } from 'react';
// import { useModal } from '@/template/shared/modal-views/use-modal';
// import ViewVariationModal from '@/app/seller/ecommerce/products/[slug]/modals/variationModals';

export default function ProductDetailsSummery({
  data,
  selectedVariation,
  setSelectedVariation,
  onDownloadFile,
}: {
  data: any;
  selectedVariation: any;
  setSelectedVariation: any;
  onDownloadFile: any;
}) {
  // handler to show sale price based on default || on selected variation
  const salePriceHandler = () => {
    // if to show on selected variation
    if (Object.keys(selectedVariation).length) {
      return parseInt(selectedVariation?.salePrice) !== 0 && selectedVariation?.salePrice
        ? selectedVariation?.salePrice + ' ' + data?.currency
        : (selectedVariation?.price as number) + ' ' + data?.currency
    }
    // else to show from default response
    else {
      return parseInt(data?.salePrice) !== 0 && data?.salePrice
        ? data?.salePrice + ' ' + data?.currency
        : (data?.price as number) + ' ' + data?.currency;
    }
  };

  // handler to show sale price based on default || on selected variation
  const priceHandler = () => {
    // if to show on selected variation
    if (Object.keys(selectedVariation).length) {
      return (selectedVariation?.price as number) + ' ' + data?.currency;
    }
    // else to show from default response
    else {
      return (data?.price as number) + ' ' + data?.currency;;
    }
  };

  // handler to show sale price based on default || on selected variation
  const pricePercentageHandler = () => {
    // if to show on selected variation
    if (Object.keys(selectedVariation).length) {
      return calculatePercentage(
        selectedVariation?.salePrice,
        selectedVariation?.price
      );
    }
    // else to show from default response
    else {
      return calculatePercentage(data?.salePrice, data?.price);
    }
  };
  return (
    <>
      <div className="border-b border-gray-200 pb-6">
        <Title as="h2" className="6xl:text-4xl mb-2 font-bold">
          {data?.title}
        </Title>
        <div className="flex flex-col items-end justify-between lg:flex-row">
          {parseInt(data?.stock) !== 0 ? (
            <Text as="p" className="text-base">
              Stock ({data?.stock})
            </Text>
          ) : (
            <Text as="p" className="text-base text-[red]">
              Out of Stock
            </Text>
          )}
          {/* {Object.keys(selectedVariation).length > 0 && ( */}
          <div>
            <div
              className="font-medium text-green-dark cursor-pointer mt-2 lg:mt-0"
              onClick={() => onDownloadFile()}
            >
              Download Order Product Data
            </div>
          </div>




          {/* )} */}
        </div>




      </div>
      <div className="pt-5">
        <div className="mb-1.5 mt-2 flex items-end font-lexend text-base">
          <div className="-mb-0.5 text-2xl font-semibold text-gray-900 lg:text-3xl">
            {data?.type === 'variable' && 'Starting From: '}
            {salePriceHandler()}
          </div>
          {/* to check on selected variation first then on default */}
          {(parseInt(selectedVariation?.salePrice) !== 0 && selectedVariation?.salePrice) ? (
            <del className="ps-1.5 font-medium text-gray-500">
              {priceHandler()}
            </del>
          ) : (
            (parseInt(data?.salePrice) !== 0 && data?.salePrice) && (
              <del className="ps-1.5 font-medium text-gray-500">
                {priceHandler()}
              </del>
            )
          )}
          {/* to check on selected variation first then on default */}
          {(parseInt(selectedVariation?.salePrice) !== 0 && selectedVariation?.salePrice) ? (
            <div className="ps-1.5 text-red">
              ({pricePercentageHandler()}% OFF)
            </div>
          ) : (
            (parseInt(data?.salePrice) !== 0 && data?.salePrice) && (
              <div className="ps-1.5 text-red">
                ({pricePercentageHandler()}% OFF)
              </div>
            )
          )}
          {Object.keys(selectedVariation)?.length > 0 && (
            <div
              className="ml-2 flex cursor-pointer items-center rounded-full bg-[#eee] px-2 py-[1px]"
              onClick={() => {
                setSelectedVariation({});
              }}
            >
              Clear
            </div>
          )}
        </div>
        <div className="font-medium text-green-dark">
          Extra Shipping Charges: {data?.shippingCost || 'N/A'} AED
        </div>

        {data?.sku && <div className="mt-5 flex items-start">
          <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
            SKU:
          </div>

          <ul className="-m-1 text-gray-900">
            <li
              className="m-1 inline-flex rounded-xl py-1 "
              key={data?.sku}
            >
              {data?.sku}
            </li>
          </ul>
        </div>}


        {data?.brand?.name !== undefined && (
          <div className="mt-5 flex items-start">
            <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
              Brand:
            </div>

            <ul className="-m-1 text-gray-900">
              <li
                className="m-1 inline-flex rounded-xl py-1 "
                key={data?.brand?._id}
              >
                {data?.brand?.name}
              </li>
            </ul>
          </div>
        )}
        {data?.tags?.length !== 0 && (
          <div className="mt-2 flex items-start">
            <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
              Tags:
            </div>

            <ul className="-m-1 text-gray-900">
              {data?.tags?.map((item: string) => (
                <li
                  className="m-1 inline-flex rounded-xl bg-gray-50 px-2.5 py-1 dark:bg-gray-100"
                  key={`${data?.title}-${item}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* category */}
        {data?.categories !== undefined && data?.categories?.length !== 0 && (
          <Collapse
            className="mt-8"
            defaultOpen={true}
            header={({ open, toggle }) => (
              <div
                role="button"
                onClick={toggle}
                className="flex w-full cursor-pointer items-center justify-between pb-5 pt-3 font-lexend text-lg font-semibold text-gray-900"
              >
                Categories:
                <div className="flex shrink-0 items-center justify-center">
                  <PiCaretDownBold
                    className={cn(
                      'h-[18px] w-[18px] transform transition-transform duration-300',
                      open && 'rotate-180'
                    )}
                  />
                </div>
              </div>
            )}
          >
            <div className="-mt-2">
              {data?.categories?.map((item: any, index: number) => (
                <div key={index}>
                  <Text className="mb-3 px-1 last:mb-0">{item?.name}:</Text>
                  <ul className="mb-2 px-5">
                    {item?.subCategories?.map((sub: any, index: any) => (
                      <li
                        key={index}
                        className="list-disc text-xs leading-relaxed text-gray-500"
                      >
                        {sub?.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Collapse>
        )}
        {/* variation */}
        {data?.variations !== undefined && data?.variations?.length > 0 && (
          <Collapse
            className="mt-4 border-t last-of-type:border-t-0"
            defaultOpen={false}
            header={({ open, toggle }) => (
              <div
                role="button"
                onClick={toggle}
                className="flex w-full cursor-pointer items-center justify-between pb-5 pt-8 font-lexend text-lg font-semibold text-gray-900"
              >
                Variations:
                <div className="flex shrink-0 items-center justify-center">
                  <PiCaretDownBold
                    className={cn(
                      'h-[18px] w-[18px] transform transition-transform duration-300',
                      open && 'rotate-180'
                    )}
                  />
                </div>
              </div>
            )}
          >
            <div className="-mt-2">
              {data?.variations?.map((item: any, index: number) => (
                <div key={index}>
                  <Text className="mb-3 px-1 last:mb-0">{item?.name}:</Text>
                  <div className="mb-2 flex flex-wrap gap-2 ">
                    {item?.subVariations?.map((sub: any, subVariIndex: any) => (
                      <div
                        className="text-xs leading-relaxed text-gray-500"
                        key={subVariIndex}
                        onClick={() => {
                          setSelectedVariation({
                            variation: item?.slug,
                            subVariationSlug: sub?.slug,
                            ...sub,
                          });
                        }}
                      >
                        <AdvancedRadio
                          key={subVariIndex}
                          value={sub?.name}
                          className={cn(
                            `flex h-10 w-[100px] shrink-0 items-center justify-center rounded-md border border-gray-300 px-3 py-2 font-medium transition-all duration-300 hover:cursor-pointer hover:border-gray-900
                            ${sub.name === selectedVariation?.name &&
                            'border-gray-600 !bg-[#000] !text-[white]'
                            }
                            `
                          )}
                        >
                          {sub?.name}
                        </AdvancedRadio>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Collapse>
        )}
      </div>
    </>
  );
}
