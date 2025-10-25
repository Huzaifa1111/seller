'use client';

import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Text, Title } from '@/components/ui/text';
import SimpleBar from '@/components/ui/simplebar';
import { Radio } from '@/components/ui/radio';
import { PiCaretDownBold } from 'react-icons/pi';
import cn from '@/utils/class-names';
import { useDrawer } from '@/app/shared/drawer-views/use-drawer';
import { ActionIcon } from '@/components/ui/action-icon';
import ForSaleFilter from './for-sale-filter';
import PriceFilter from './price-filter';
import AccommodationFilter from './date';
import { Collapse } from '@/components/ui/collapse';
import { CheckboxGroup } from '@/components/ui/checkbox-group';
import { Checkbox } from '@/components/ui/checkbox';
import { PiXBold } from 'react-icons/pi';
import { useEffect, useState } from 'react';

export default function FilterDrawerView({
  allCategories,
  getAllProductListHandler,
  allSelectedFilters,
  setFilterSearchedValue,
  filterSearchedValue,
}: any) {
  const { closeDrawer } = useDrawer();
  // state for selectedOption
  const [selectedOption, setSelectedOption]: any = useState({});
  // state for brands
  const [values, setValues]: any = useState([]);
  // state for catefories
  const [selectedCategories, setSelectedCaregories]: any = useState([]);
  const [collapsibleOptions, setCollapsibleOptions] = useState({
    type: false,
    priceType: false,
    price: false,
    categories: false,
    brands: false,
    date: false,
  });
  // states for desktop search input
  const [hasSearched, setHasSearched] = useState(false);

  const selectedCollapsibleOptionsHandler = (allSelectedFilters: any) => {
    let duplicate = { ...collapsibleOptions };
    if (allSelectedFilters?.type) {
      duplicate.type = true;
    }
    if (allSelectedFilters?.priceType) {
      duplicate.priceType = true;
    }
    if (allSelectedFilters?.minPrice || allSelectedFilters?.maxPrice) {
      duplicate.price = true;
    }
    if (
      allSelectedFilters?.categories !== undefined &&
      allSelectedFilters?.categories?.length > 0
    ) {
      duplicate.categories = true;
    }
    if (
      allSelectedFilters?.brandIds !== undefined &&
      allSelectedFilters?.brandIds?.length > 0
    ) {
      duplicate.brands = true;
    }
    if (
      (allSelectedFilters?.startDate !== undefined &&
        allSelectedFilters?.startDate !== '') ||
      (allSelectedFilters?.endDate !== undefined &&
        allSelectedFilters?.endDate !== '')
    ) {
      duplicate.type = true;
    }
    setCollapsibleOptions(duplicate);
  };

  // useEffect to check the selected options for filters
  useEffect(() => {
    if (allSelectedFilters && Object?.keys(allSelectedFilters).length > 0) {
      const startDate =
        allSelectedFilters?.startDate !== undefined
          ? new Date(allSelectedFilters?.startDate)
          : '';
      const endDate =
        allSelectedFilters?.endDate !== undefined
          ? new Date(allSelectedFilters?.endDate)
          : '';
      let options = allSelectedFilters;
      if (startDate !== '') {
        options = { ...options, startDate: startDate };
      }
      if (endDate !== '') {
        options = { ...options, endDate: endDate };
      }
      setSelectedOption(options);
      setSelectedCaregories(
        allSelectedFilters?.categories !== undefined &&
          allSelectedFilters?.categories?.length > 0
          ? allSelectedFilters?.categories
          : []
      );
      setValues(
        allSelectedFilters?.brandIds !== undefined &&
          allSelectedFilters?.brandIds?.length > 0
          ? allSelectedFilters?.brandIds
          : []
      );
      selectedCollapsibleOptionsHandler(allSelectedFilters);
    }
  }, [allSelectedFilters]);

  // handler to create payload for categories on using onChage
  const categoryOnChangeHandler = (id?: any, subId?: any) => {
    // to check parent option is selected or not
    const selectedparentOption = selectedCategories?.find(
      (item: any) => item?.category === id
    );
    // to check sub option is selected or not
    let selectedSubOption: any = [];
    selectedCategories?.map((item: any) => {
      item?.subCategory?.map((key: any) => {
        if (key === subId) {
          selectedSubOption?.push(key);
        }
      });
    });
    // to delete record if parent option is selected
    if (
      id &&
      subId === '' &&
      selectedparentOption !== undefined &&
      selectedparentOption?.category === id
    ) {
      // to check parent option is selected or not
      const remaingCategories = selectedCategories?.filter(
        (item: any) => item?.category !== id
      );
      setSelectedCaregories(remaingCategories);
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
      selectedCategories?.map((item: any, index: any) => {
        item.subCategory?.map((sub: any) => {
          if (item.category === id && sub === subId) {
            const remaingRecord = selectedCategories[
              index
            ]?.subCategory?.filter((key: any) => key !== subId);
            duplicate[index] = {
              category: id,
              subCategory: remaingRecord,
            };
          }
        });
      });
      setSelectedCaregories(duplicate);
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
        setSelectedCaregories(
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
            setSelectedCaregories(duplicate);
            check = true;
          } else if (!check) {
            setSelectedCaregories([
              ...duplicate,
              {
                category: id,
                subCategory: [subId],
              },
            ]);
          }
        });
      } else {
        setSelectedCaregories([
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

  // handler to create payload for selected filters
  const searchPayloadHandler = () => {
    let params = {};
    if (selectedOption?.type !== undefined && selectedOption?.type !== '') {
      params = { ...params, type: selectedOption?.type };
    }
    if (
      selectedOption?.minPrice !== undefined &&
      selectedOption?.minPrice !== ''
    ) {
      params = { ...params, minPrice: selectedOption?.minPrice };
    }
    if (
      selectedOption?.maxPrice !== undefined &&
      selectedOption?.maxPrice !== ''
    ) {
      params = { ...params, maxPrice: selectedOption?.maxPrice };
    }
    if (
      selectedOption?.startDate !== undefined &&
      selectedOption?.startDate !== ''
    ) {
      params = {
        ...params,
        startDate: selectedOption?.startDate?.toString(),
      };
    }
    if (
      selectedOption?.endDate !== undefined &&
      selectedOption?.endDate !== ''
    ) {
      params = {
        ...params,
        endDate: selectedOption?.endDate?.toString(),
      };
    }
    if (
      selectedOption?.priceType !== undefined &&
      selectedOption?.priceType !== ''
    ) {
      params = {
        ...params,
        priceType: selectedOption?.priceType,
      };
    }
    if (selectedCategories !== undefined && selectedCategories?.length > 0) {
      params = {
        ...params,
        categories: selectedCategories,
      };
    }
    if (values !== undefined && values?.length > 0) {
      params = {
        ...params,
        brandIds: values,
      };
    }
    return params;
  };
  return (
    <div className="flex h-full w-full flex-col overflow-y-auto rounded-xl border-gray-200 bg-white  shadow-lg lg:border lg:pb-28">
      {/* <div className="flex w-[inherit] h-full lg:fixed lg:pb-52 flex-col overflow-y-auto rounded-xl border-gray-200 bg-white  shadow-lg lg:border "> */}
      <div className="-mx-5 mb-6 flex items-center justify-between border-b border-gray-200 px-4 py-4">
        <Title as="h3" className="block px-5 font-semibold lg:hidden">
          Recommended Filters
        </Title>
        {/* desktop search */}
        <div className="relative hidden w-full px-5 lg:block">
          <form
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
              const payload = {
                searchKeyword: filterSearchedValue,
              };
              setHasSearched(true);
              getAllProductListHandler(filterSearchedValue !== '' && payload);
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
            {filterSearchedValue !== '' && (
              <div className="">
                <button
                  className="absolute left-1 z-10 mr-[2px] mt-[2px] rounded-[5px] py-2 pl-[5px]"
                  onClick={() => {
                    setFilterSearchedValue('');
                    setHasSearched(false);
                    getAllProductListHandler();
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
              value={filterSearchedValue}
              style={{
                paddingLeft: filterSearchedValue ? '20px' : '0px',
              }}
              defaultValue={selectedOption?.minPrice}
              onChange={(e) => {
                setFilterSearchedValue(e.target.value);
              }}
            />
          </form>
        </div>
        <ActionIcon
          size="sm"
          rounded="full"
          variant="text"
          className="block lg:hidden"
          onClick={() => closeDrawer()}
        >
          <PiXBold className="h-4 w-4" />
        </ActionIcon>
      </div>
      <SimpleBar className="relative -mx-5 px-5">
        <div className="space-y-9">
          <>
            {/* type */}
            <Collapse
              className="border-b border-gray-200 px-5 pb-5"
              defaultOpen={allSelectedFilters?.type ? true : true}
              header={({ open, toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className=" flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
                >
                  Type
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
            {/*Price type */}
            <Collapse
              className="!mt-6 border-b border-gray-200 px-5 pb-6"
              defaultOpen={allSelectedFilters?.priceType ? true : true}
              header={({ open, toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
                >
                  Price Type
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
                <div className="flex flex-col space-y-4">
                  <Radio
                    key={`0`}
                    labelClassName="text-gray-800 font-normal"
                    label={'All Products'}
                    name="priceType"
                    value={'all'}
                    checked={selectedOption?.priceType === 'all' && true}
                    onChange={(e) => {
                      setSelectedOption({
                        ...selectedOption,
                        priceType: e.target.value,
                      });
                    }}
                    inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
                  />
                  <Radio
                    key={`1`}
                    labelClassName="text-gray-800 font-normal"
                    label={'Sale Products '}
                    name="priceType"
                    value={'sale'}
                    // defaultChecked={""}
                    checked={selectedOption?.priceType === 'sale' && true}
                    onChange={(e: any) => {
                      setSelectedOption({
                        ...selectedOption,
                        priceType: e.target.value,
                      });
                    }}
                    inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
                  />
                </div>
              </div>
            </Collapse>
            {/* price */}
            <Collapse
              className="!mt-6 border-b border-gray-200 px-5 pb-6"
              defaultOpen={
                allSelectedFilters?.minPrice || allSelectedFilters?.maxPrice
                  ? true
                  : true
              }
              header={({ open, toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
                >
                  Price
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
              className="!mt-6 border-b border-gray-200 px-5 pb-6"
              defaultOpen={
                allSelectedFilters?.categories !== undefined &&
                  allSelectedFilters?.categories?.length > 0
                  ? true
                  : true
              }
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
                {allCategories?.data?.categories?.map(
                  (item: any, index: any) => (
                    <>
                      <Checkbox
                        key={`${item.name}-key-${item._id}`}
                        label={
                          <>
                            <b>
                              {' '}
                              {item.name} ({item?.count})
                            </b>
                          </>
                        }
                        onChange={(e) =>
                          categoryOnChangeHandler(e.target.value, '')
                        }
                        labelClassName="w-full"
                        name={item.name.toLowerCase()}
                        value={item.slug}
                        checked={checkedCategoryHandler(item?.slug, 'category')}
                      />
                      {/* subcategories */}
                      <div className="mr-2 mt-0 space-y-0 pb-5 pl-5">
                        {item?.subCategories?.map((subCat: any) => (
                          <Checkbox
                            onChange={() =>
                              categoryOnChangeHandler(item?.slug, subCat?.slug)
                            }
                            key={`${subCat.name}-key-${subCat._id}`}
                            label={subCat.name}
                            labelClassName="w-full"
                            name={subCat?.name.toLowerCase()}
                            value={subCat.slug}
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
                  )
                )}
                {/* </CheckboxGroup> */}

                {!allCategories?.data?.categories.length ? (
                  <div className="text-gray-500">No result found</div>
                ) : null}
              </div>
            </Collapse>
            {/* BRANDS */}
            <Collapse
              className="!mt-6 border-b border-gray-200 px-5 pb-6"
              defaultOpen={
                allSelectedFilters?.brandIds !== undefined &&
                  allSelectedFilters?.brandIds?.length > 0
                  ? true
                  : true
              }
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
                  // onChange={(e: any) => {
                  //   handleOnChange(e.target.value);
                  // }}
                  className="space-y-3.5"
                >
                  {allCategories?.data?.brands?.map((item: any) => (
                    <Checkbox
                      key={`${item?.name}-key-${item._id}`}
                      label={item?.name}
                      labelClassName="w-full"
                      name={item?.name?.toLowerCase()}
                      value={item._id}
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
              className="!mt-6 px-5"
              defaultOpen={
                (allSelectedFilters?.startDate !== undefined &&
                  allSelectedFilters?.startDate !== '') ||
                  (allSelectedFilters?.endDate !== undefined &&
                    allSelectedFilters?.endDate !== '')
                  ? true
                  : true
              }
              header={({ open, toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className=" flex w-full cursor-pointer items-center justify-between text-base font-semibold text-gray-900"
                >
                  Date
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
              <div className="price-field   flex  items-center pb-5 pt-5">
                <AccommodationFilter
                  selectedOption={selectedOption}
                  setSelectedOption={setSelectedOption}
                />
              </div>
            </Collapse>
          </>
        </div>
      </SimpleBar>
      <div className="!relative flex w-full justify-center px-5">
        <div className="sticky bottom-0 flex w-full flex-col items-center justify-center gap-3 bg-white pb-3">
          {(selectedOption &&
            Object.keys(selectedOption)?.length > 0 &&
            selectedOption?.minPrice !== '' &&
            selectedOption?.maxPrice !== '') ||
            (selectedCategories && selectedCategories?.length > 0) ||
            values?.length > 0 ? (
            <div className="lg:fixed lg:bottom-12 lg:z-50">
              <Button
                size="lg"
                variant="outline"
                className="w-full bg-white mb-3 dark:text-white"
                onClick={() => {
                  setSelectedOption({
                    minPrice: '',
                    maxPrice: '',
                  });
                  setValues([]);
                  setSelectedCaregories();
                  getAllProductListHandler();
                  closeDrawer();
                }}
              >
                Reset All
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  // getAllProductListHandler
                  setSelectedOption({
                    minPrice: '',
                    maxPrice: '',
                  });
                  setValues([]);
                  setSelectedCaregories([]);
                  const payload = searchPayloadHandler();
                  getAllProductListHandler(payload);
                  closeDrawer();
                }}
                className="w-full capitalize dark:bg-gray-200 dark:text-white dark:active:bg-gray-200"
              >
                Show results
              </Button>
            </div>
          ) : null}
          {/* <Button
            size="lg"
            onClick={() => {
              // getAllProductListHandler
              setSelectedOption({
                minPrice: '',
                maxPrice: '',
              });
              setValues([]);
              setSelectedCaregories([]);
              const payload = searchPayloadHandler();
              getAllProductListHandler(payload);
              closeDrawer();
            }}
            className="w-full capitalize dark:bg-gray-200 dark:text-white dark:active:bg-gray-200"
          >
            Show results
          </Button> */}
        </div>
      </div>
    </div>
  );
}
