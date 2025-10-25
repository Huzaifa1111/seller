'use client';

import { Button } from '@/components/ui/button';
// import BeefIcon from '@/app/shared/icons/beef';

function getIndexByValue(arr: any[], value: string) {
  return arr.findIndex((item) => item.value === value);
}

export default function POSProductCategory({
  allCategories,
  setAllSelectedFilters,
  allSelectedFilters,
  getAllProductListHandler,
}: {
  allCategories: any;
  setAllSelectedFilters: any;
  allSelectedFilters: any;
  getAllProductListHandler: any;
}) {
  return (
    <div className="flex w-full items-center gap-2.5 overflow-x-auto pb-[1px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <Button
        onClick={() => getAllProductListHandler()}
        variant={
          allSelectedFilters?.categories?.length === 1 &&
            allSelectedFilters?.categories[0]?.category
            ? 'outline'
            : 'solid'
        }
        className="flex shrink-0 gap-1.5"
      >
        All Categories
      </Button>
      {allCategories?.map((option: any, idx: any) => {
        // const Icon = option.icon;
        return (
          <Button
            key={idx}
            variant={
              allSelectedFilters?.categories?.length === 1 &&
                allSelectedFilters?.categories[0]?.category === option?.slug
                ? 'solid'
                : 'outline'
            }
            className="inline-flex shrink-0 gap-1.5 scroll-smooth focus-visible:border-0 focus-visible:ring-0 active:ring-0 focus-visible:enabled:border-0"
            onClick={() => {
              const payload = {
                categories: [
                  {
                    category: option?.slug,
                    subCategory: [],
                  },
                ],
              };
              setAllSelectedFilters({
                ...allSelectedFilters,
                ...payload,
              });

              getAllProductListHandler(payload);
            }}
          >
            <span>
              {/* <img
                src={img}
                className="h-[5px] w-[5px]"
                alt="ui/ux review check"
              /> */}
              {/* <BeefIcon className="h-5 w-5" /> */}
            </span>
            {option?.name}
          </Button>
        );
      })}
    </div>
  );
}
