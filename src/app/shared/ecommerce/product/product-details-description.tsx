'use client';

import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import { Collapse } from '@/components/ui/collapse';
import { PiCaretDownBold } from 'react-icons/pi';

export default function ProductDetailsDescription({ data }: any) {
  return (
    <Collapse
      className="border-t last-of-type:border-t-0"
      defaultOpen={true}
      header={({ open, toggle }) => (
        <div
          role="button"
          onClick={toggle}
          className="flex w-full cursor-pointer items-center justify-between py-6 font-lexend text-lg font-semibold text-gray-900"
        >
          Product Details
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
      <div className="-mt-2 pb-7">
        <p
          className="pb-2 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: data?.description }}
        ></p>
        {/* <div className="mt-6 flex items-start">
          <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
            <PiTagLight className="me-1.5 h-[18px] w-[18px]" /> Tags:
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
        <div className="mt-2 flex items-start">
          <div className="me-3 mt-1 flex shrink-0 items-center font-medium text-gray-900">
            Category:
          </div>

          <ul className="-m-1 text-gray-900">
            {data?.categories?.map((item: any) => (
              <li
                className="m-1 inline-flex rounded-xl bg-gray-50 px-2.5 py-1 dark:bg-gray-100"
                key={`${data?.title}-${item?.name}`}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div> */}
      </div>
    </Collapse>
  );
}
