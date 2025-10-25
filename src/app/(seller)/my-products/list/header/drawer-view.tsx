'use client';

import { PiCaretDownBold } from 'react-icons/pi';
import cn from '@/utils/class-names';
import ForSaleFilter from './for-sale-filter';
import PriceFilter from './price-filter';
import DateFilter from './date';
import { Collapse } from '@/components/ui/collapse';
import { CheckboxGroup } from '@/components/ui/checkbox-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useEffect, useState } from 'react';
import { useAllFiltersDataListQuery, useGetProductsCreationQuery } from '@/services/products';

export default function FilterDrawerView({
  selectedOption,
  setSelectedOption,
  selectedCategories,
  setSelectedCategories,
}: any) {

  const {
    data: allCategories,
    isLoading: isCategoryDataLoading,
    isError: isUserDataError,
  } = useAllFiltersDataListQuery({ isOwnProducts: true });

  const [values, setValues]: any = useState([]);

  useEffect(() => {
    if (selectedOption?.brands) {
      setValues(selectedOption?.brands);
    }
  }, []);

  // handler to create payload for categories on using onChange
  const categoryOnChangeHandler = (id?: any, subId?: any) => {
    // to check parent option is selected or not
    const selectedParentOption = selectedCategories?.find(
      (item: any) => item?.category === id
    );
    // to check sub option is selected or not
    let selectedSubOption: any = [];
    selectedCategories?.map?.((item: any) => {
      item?.subCategory?.map?.((key: any) => {
        if (key === subId) {
          selectedSubOption?.push(key);
        }
      });
    });
    // to delete record if parent option is selected
    if (
      id &&
      subId === '' &&
      selectedParentOption !== undefined &&
      selectedParentOption?.category === id
    ) {
      // to check parent option is selected or not
      const remainingCategories = selectedCategories?.filter(
        (item: any) => item?.category !== id
      );
      setSelectedCategories(remainingCategories);
    }
    // to delete record if sub option is selected
    else if (
      id &&
      subId &&
      selectedSubOption !== undefined &&
      selectedSubOption?.length !== 0
    ) {
      // to check parent option is selected or not
      let duplicate: any = [...selectedCategories];
      selectedCategories?.map?.((item: any, index: any) => {
        item?.subCategory?.map?.((sub: any) => {
          if (item?.category === id && sub === subId) {
            const remainingRecord = selectedCategories[
              index
            ]?.subCategory?.filter((key: any) => key !== subId);
            duplicate[index] = {
              category: id,
              subCategory: remainingRecord,
            };
          }
        });
      });
      setSelectedCategories(duplicate);
    }
    // if -> to add category (parent Category)
    else if (id && subId === '') {
      // to check parent option is selected or not
      const selectedSubOption = selectedCategories?.find(
        (item: any) => item?.category === id
      );
      if (
        selectedSubOption?.category === '' ||
        selectedSubOption === undefined
      ) {
        setSelectedCategories(
          selectedCategories?.length > 0
            ? [
              ...selectedCategories,
              {
                category: id,
                subCategory: [],
              },
            ]
            : [
              {
                category: id,
                subCategory: [],
              },
            ]
        );
      }
      return;
    }
    // else to add sub category
    else {
      // to check parent option is selected or not
      let duplicate: any = [...selectedCategories];
      let check = false;
      if (selectedCategories?.length > 0) {
        selectedCategories?.find((item: any, index: any) => {
          if (item?.category === id) {
            let newObject = {
              category: id,
              subCategory:
                item?.subCategory?.length > 0
                  ? [...item?.subCategory, subId]
                  : [subId],
            };
            duplicate[index] = newObject;
            setSelectedCategories(duplicate);
            check = true;
          } else if (!check) {
            setSelectedCategories([
              ...duplicate,
              {
                category: id,
                subCategory: [subId],
              },
            ]);
          }
        });
      } else {
        setSelectedCategories([
          {
            category: id,
            subCategory: [subId],
          },
        ]);
      }
    }
  };

  // handler to check selected options
  const checkedCategoryHandler = (slug: any, key: any, parentSlug?: any) => {
    const selectedRecord = selectedCategories?.find(
      (item: any) => item?.category === parentSlug
    );
    // to show parent checked option
    if (key === 'category') {
      return selectedCategories?.find((item: any) => item?.category === slug)
        ? true
        : false;
    }
    // suboption
    else {
      return selectedRecord?.subCategory?.find((item: any) => item === slug)
        ? true
        : false;
    }
  };

  // handler to add brands
  const brandsOnChangeHandler = (value: any) => {
    if (selectedOption?.brands?.find((item: any) => item === value)) {
      let allRemaingBrands = selectedOption?.brands?.filter(
        (item: any) => item !== value
      );
      setSelectedOption({
        ...selectedOption,
        brands: allRemaingBrands,
      });
    } else {
      setSelectedOption({
        ...selectedOption,
        brands:
          selectedOption?.brands !== null &&
            selectedOption?.brands !== undefined
            ? [...selectedOption?.brands, value]
            : [value],
      });
    }
  };

  return (
    <div className="space-y-9 px-5 pb-20">
      <>
        {/* type */}
        <Collapse
          className=""
          defaultOpen={false}
          header={({ open, toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
            >
              Filter By Type
              <PiCaretDownBold
                strokeWidth={3}
                className={cn(
                  'h-3.5 w-3.5 -rotate-90 text-gray-500 transition-transform duration-200 rtl:rotate-90',
                  open && 'rotate-0 rtl:rotate-0'
                )}
              />
            </button>
          )}
        >
          <div className="price-field   flex  items-center pt-5">
            <ForSaleFilter
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
            />
          </div>
        </Collapse>
        {/* price */}
        <Collapse
          className=""
          defaultOpen={false}
          header={({ open, toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
            >
              Filter By Price
              <PiCaretDownBold
                strokeWidth={3}
                className={cn(
                  'h-3.5 w-3.5 -rotate-90 text-gray-500 transition-transform duration-200 rtl:rotate-90',
                  open && 'rotate-0 rtl:rotate-0'
                )}
              />
            </button>
          )}
        >
          <div className="price-field   flex  items-center pt-5">
            <PriceFilter
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
            />
          </div>
        </Collapse>
        {/* category */}
        <Collapse
          defaultOpen={false}
          className=""
          header={({ open, toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
            >
              Categories ({allCategories?.data?.categories?.length})
              <PiCaretDownBold
                strokeWidth={3}
                className={cn(
                  'h-3.5 w-3.5 -rotate-90 text-gray-500 transition-transform duration-200 rtl:rotate-90',
                  open && 'rotate-0 rtl:rotate-0'
                )}
              />
            </button>
          )}
        >
          <div className="flex flex-col pt-5">
            {allCategories?.data?.categories?.map?.((item: any, index: any) => (
              <>
                <Checkbox
                  key={`${item?.name}-key-${item?._id}`}
                  label={
                    <>
                      <b>
                        {item?.name} ({item?.count})
                      </b>
                    </>
                  }
                  onChange={(e) =>
                    categoryOnChangeHandler(e?.target?.value, '')
                  }
                  labelClassName="w-full"
                  name={item?.name?.toLowerCase()}
                  value={item?.slug}
                  checked={checkedCategoryHandler(item?.slug, 'category')}
                />
                {/* subcategories */}
                <div className="mr-2 mt-0 space-y-0 pb-5 pl-5">
                  {item?.subCategories?.map?.((subCat: any) => (
                    <Checkbox
                      onChange={() =>
                        categoryOnChangeHandler(item?.slug, subCat?.slug)
                      }
                      key={`${subCat?.name}-key-${subCat?._id}`}
                      label={subCat?.name}
                      labelClassName="w-full"
                      name={subCat?.name?.toLowerCase()}
                      value={subCat?.slug}
                      className="pt-2"
                      checked={checkedCategoryHandler(
                        subCat?.slug,
                        'subCategory',
                        item?.slug
                      )}
                    />
                  ))}
                </div>
              </>
            ))}

            {!allCategories?.data?.categories.length ? (
              <div className="text-gray-500">No result found</div>
            ) : null}
          </div>
        </Collapse>
        {/* BRANDS */}
        <Collapse
          className=""
          header={({ open, toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
            >
              Brands ({allCategories?.data?.brands?.length})
              <PiCaretDownBold
                strokeWidth={3}
                className={cn(
                  'h-3.5 w-3.5 -rotate-90 text-gray-500 transition-transform duration-200 rtl:rotate-90',
                  open && 'rotate-0 rtl:rotate-0'
                )}
              />
            </button>
          )}
        >
          <div className="flex flex-col pt-5">
            <CheckboxGroup
              values={values}
              setValues={setValues}
              onChange={(e: any) => {
                brandsOnChangeHandler(e?.target?.value);
              }}
              className="space-y-3.5"
            >
              {allCategories?.data?.brands?.map?.((item: any) => (
                <Checkbox
                  key={`${item?.name}-key-${item?._id}`}
                  label={item?.name}
                  labelClassName="w-full"
                  name={item?.name?.toLowerCase()}
                  value={item?._id}
                />
              ))}
            </CheckboxGroup>

            {!allCategories?.data?.brands.length ? (
              <div className="text-gray-500">No result found</div>
            ) : null}
          </div>
        </Collapse>
        {/* date */}
        <Collapse
          className=""
          defaultOpen={false}
          header={({ open, toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
            >
              Filter By Date
              <PiCaretDownBold
                strokeWidth={3}
                className={cn(
                  'h-3.5 w-3.5 -rotate-90 text-gray-500 transition-transform duration-200 rtl:rotate-90',
                  open && 'rotate-0 rtl:rotate-0'
                )}
              />
            </button>
          )}
        >
          <div className="price-field   flex  items-center pt-5">
            <DateFilter
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
            />
          </div>
        </Collapse>
      </>
    </div>
  );
}
