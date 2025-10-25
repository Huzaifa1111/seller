'use client';

import { toCurrency } from '@/utils/to-currency';
import { Title, Text } from '@/components/ui/text';
import { calculatePercentage } from '@/utils/calculate-percentage';
import { Collapse } from '@/components/ui/collapse';
import { PiCaretDownBold } from 'react-icons/pi';
import cn from '@/utils/class-names';

export default function ProductDetailsSummery({ data }: { data: any }) {
  return (
    <>
      <div className="border-b border-gray-200 pb-6">
        <Title as="h2" className="6xl:text-4xl mb-2 font-bold capitalize">
          {data?.title}
        </Title>
        {parseInt(data?.stock) !== 0 ? (
          <Text as="p" className="text-base">
            {
              +data?.stock > 0 ?
                `Stock ${data?.stock}` : "Out of Stock"
            }
          </Text>
        ) : (
          <Text as="p" className="text-base text-[red]">
            Out of Stock
          </Text>
        )}
      </div>

      <div className="pt-5">
        <div className="mb-1.5 mt-2 flex items-end font-lexend text-base">
          <div className="-mb-0.5 text-2xl font-semibold text-gray-900 lg:text-3xl">
            {toCurrency(
              parseInt(data?.salePrice) !== 0
                ? data?.salePrice
                : (data?.price as number)
            )}
          </div>
          {parseInt(data?.salePrice) !== 0 && (
            <del className="ps-1.5 font-medium text-gray-500">
              {toCurrency(data?.price as number)}
            </del>
          )}
          {parseInt(data?.salePrice) !== 0 && (
            <div className="ps-1.5 text-red">
              ({calculatePercentage(data?.salePrice, data?.price)}% OFF)
            </div>
          )}
        </div>
        <div className="font-medium text-green-dark">
          Inclusive of all taxes
        </div>
        {data?.brand !== undefined && (
          <div className="mt-5 flex items-start">
            <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
              Brand:
            </div>

            <ul className="-m-1 text-gray-900">
              <li
                className="m-1 inline-flex rounded-xl py-1 "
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
        {/* variation */}
        {data?.variations?.length !== 0 && (
          <Collapse
            className="mt-8 border-t last-of-type:border-t-0"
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
              {data?.variations?.map((item: any) => (
                <div key={item?.name}>
                  <Text className="mb-3 px-1 last:mb-0">{item?.name}:</Text>
                  <ul className="mb-2 px-5">
                    {item?.subVariations?.map((sub: any) => (
                      <li key={sub?.name} className="list-disc text-xs leading-relaxed text-gray-500">
                        {sub?.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Collapse>
        )}
        {/* category */}
        {data?.categories?.length !== 0 && (
          <Collapse
            className="mt-4"
            defaultOpen={false}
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
              {data?.categories?.map((item: any) => (
                <div key={item?.name}>
                  <Text className="mb-3 px-1 last:mb-0">{item?.name}:</Text>
                  <ul className="mb-2 px-5">
                    {item?.subCategories?.map((sub: any) => (
                      <li key={sub?.name} className="list-disc text-xs leading-relaxed text-gray-500">
                        {sub?.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Collapse>
        )}
      </div>
    </>
  );
}
