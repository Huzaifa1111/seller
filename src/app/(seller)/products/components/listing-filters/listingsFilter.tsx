'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { PiSliders } from 'react-icons/pi';
import cn from '@/utils/class-names';
import { Button } from '@/components/ui/button';
import { useDrawer } from '@/app/shared/drawer-views/use-drawer';
import { Title } from '@/components/ui/text';
import Spinner from '@/components/ui/spinner';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

const FilterDrawerView = dynamic(() => import('./drawer-view'), { ssr: false });

export function PopoverContent({
  title,
  children,
  className,
}: React.PropsWithChildren<{
  title: string;
  className?: string;
  setOpen: (value: boolean) => void;
}>) {
  return (
    <div className={cn('w-44', className)}>
      <div className="p-4 pt-3.5">
        <Title
          as="h4"
          className="mb-5 text-start text-sm font-semibold capitalize text-gray-600"
        >
          {title}
        </Title>
        {children}
      </div>
    </div>
  );
}

export default function ListingFilters({
  className,
  allCategories,
  getAllProductListHandler,
  isCategoryDataLoading,
  allSelectedFilters,
}: {
  className?: string;
  allCategories: any;
  getAllProductListHandler: any;
  isCategoryDataLoading: any;
  allSelectedFilters: any;
}) {
  const [searchValue, setSearchValue] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const { openDrawer } = useDrawer();

  return (
    <div className={cn('flex items-center justify-between gap-3 ', className)}>
      <div className="relative flex flex-grow items-center gap-3">
        <div className="relative w-full xs:max-w-[280px]">
          <form
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
              const payload = {
                searchKeyword: searchValue,
              };
              setHasSearched(true);
              getAllProductListHandler(searchValue !== '' && payload);
            }}
          >
            <div>
              <button
                className="absolute right-0 z-10 mr-[0px] mt-[0px] h-full rounded-r-[5px] bg-black p-2 px-2 text-white"
                type="submit"
              >
                <Image
                  fill
                  priority
                  src={'/search.png'}
                  // placeholder={"blur"}
                  blurDataURL={'/search.png'}
                  alt={'search'}
                  sizes=""
                  className="!relative !h-[20px]"
                />
              </button>
            </div>
            {searchValue !== '' && (
              <div className="">
                <button
                  className="absolute left-1 z-10 mr-[2px] mt-[2px] rounded-[5px] py-2 pl-[5px]"
                  onClick={() => {
                    setSearchValue('');
                    if (hasSearched) {
                      setHasSearched(false);
                      getAllProductListHandler();
                    }
                  }}
                >
                  <Image
                    fill
                    priority
                    src={'/cross.png'}
                    // placeholder={"blur"}
                    blurDataURL={'/cross.png'}
                    alt={'search'}
                    sizes=""
                    className="!relative !h-[20px]"
                  />
                </button>
              </div>
            )}
            <Input
              label={``}
              placeholder={`Search Product`}
              name={'search'}
              className=""
              autoComplete={'off'}
              labelClassName="font-medium text-gray-900 dark:text-white capitalize !text-[15px]"
              value={searchValue}
              style={{ paddingLeft: searchValue ? '20px' : '0px' }}
              // defaultValue={selectedOption?.minPrice}
              onChange={(e) => {
                setSearchValue(e.target.value);
              }}
            />
          </form>
        </div>
      </div>
      <Button
        type="button"
        className="flex-shrink-0 dark:text-white"
        onClick={() => {
          if (!isCategoryDataLoading) {
            openDrawer({
              view: (
                <FilterDrawerView
                  allSelectedFilters={allSelectedFilters}
                  allCategories={allCategories}
                  getAllProductListHandler={getAllProductListHandler}
                />
              ),
              placement: 'right',
              activeDrawer: 'DrawerView',
            });
          }
        }}
      >
        {isCategoryDataLoading ? (
          <Spinner className="text-white" />
        ) : (
          <>
            <PiSliders className="me-2 h-4 w-4 rotate-90" />
            Filters
          </>
        )}
      </Button>
    </div>
  );
}
