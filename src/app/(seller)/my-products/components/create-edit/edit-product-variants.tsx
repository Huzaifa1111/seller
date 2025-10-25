'use client';

import dynamic from 'next/dynamic';
import { Controller, useFormContext } from 'react-hook-form';
import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import TrashIcon from '@/components/icons/trash';
import SelectLoader from '@/components/loader/select-loader';
import { PiPlusBold } from 'react-icons/pi';
import { Input } from '@/components/ui/input';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

export default function ProductVariations({
  className,
  selectedVariations,
  setSelectedVariations,
  variationsDropdownList,
}: any) {
  const {
    register,
    watch,
    control,
    formState: { errors },
  } = useFormContext();

  // subVariation Options
  const allOptionsHandler = (slug: any) => {
    let subVariations = variationsDropdownList?.find(
      (item: any) => item?.slug === slug
    );
    return subVariations?.subVariations;
  };

  let variationsObject = {
    isActive: '',
    name: '',
    price: '',
    salePrice: '',
    slug: '',
    stock: '',
  };

  // onChange Handler
  const onChangeHandler = (key: any, value: any, index: any) => {
    let duplicate = [...selectedVariations];
    // if for main select object
    if (key === 'variant') {
      duplicate[index]._id = value?._id;
      duplicate[index].isActive = value?.isActive ? value?.isActive : false;
      duplicate[index].name = value?.name;
      duplicate[index].slug = value?.slug;
      duplicate[index].subVariations = value?.subVariations;
      duplicate[index].selectedSubVariations = variationsObject;
    }
    // first option of sub
    else if (key === 'name') {
      let subOption = { ...duplicate[index].selectedSubVariations };
      subOption[key] = value?.name;
      subOption.slug = value?.slug;
      duplicate[index].selectedSubVariations = subOption;
    }
    // price, salePrice , stock
    else {
      let subOption = { ...duplicate[index].selectedSubVariations };
      subOption[key] = value;
      duplicate[index].selectedSubVariations = subOption;
    }
    setSelectedVariations(duplicate);
  };

  // remove option
  const removeSelectedOption = (value: any) => {
    let remaingRecords = selectedVariations?.filter(
      (item: any, index: any) => index !== value
    );
    setSelectedVariations(remaingRecords);
  };

  return (
    <FormGroup
      title="Variant Options"
      description="Add your product variants here"
      className={cn(className)}
    >
      {selectedVariations?.map((item: any, index: any) => (
        <div
          key={item?._id}
          className="col-span-full flex flex-col gap-4 xl:gap-7"
        >
          <div className="flex gap-4 xl:gap-7">
            <Controller
              name={item?.name}
              control={control}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={variationsDropdownList}
                  value={item?.name}
                  onChange={(event: any) => {
                    onChangeHandler('variant', event, index);
                  }}
                  label="Variant"
                  className="w-full !basis-full @2xl:w-auto @2xl:flex-grow"
                  getOptionValue={(option) => ({ ...option })}
                  error={errors?.variations?.message as string}
                />
              )}
            />
            {selectedVariations?.length > 1 && (
              <ActionIcon
                onClick={() => removeSelectedOption(index)}
                variant="flat"
                className="mt-7 shrink-0"
              >
                <TrashIcon className="h-4 w-4" />
              </ActionIcon>
            )}
          </div>

          {/* {!!selectedVariationsList?.[index]?.name && ( */}
          <div className="flex gap-4 xl:gap-7">
            {/* {!!selectedVariationsList?.[index]?.name?.subVariations */}
            {/* ?.length && ( */}
            <Controller
              name={item?.selectedSubVariations?.name || ''}
              control={control}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={allOptionsHandler(item?.slug) || []}
                  // options={selectedVariations?.[index]?.subVariations || []}
                  value={item?.selectedSubVariations?.name}
                  onChange={(event: any) => {
                    onChangeHandler('name', event, index);
                  }}
                  label="Sub Variant"
                  className="w-full @2xl:w-auto @2xl:flex-grow"
                  getOptionValue={(option) => ({ ...option })}
                />
              )}
            />
            {/* )} */}

            <Input
              label="Price"
              placeholder="Enter price here"
              onChange={(event: any) => {
                onChangeHandler('price', event.target.value, index);
              }}
              value={item?.selectedSubVariations?.price}
              type="number"
            />

            <Input
              label="Sale Price"
              onChange={(event: any) => {
                onChangeHandler('salePrice', event.target.value, index);
              }}
              placeholder="Enter sale price here"
              value={item?.selectedSubVariations?.salePrice}
              type="number"
            />

            <Input
              type="number"
              label="Stock"
              onChange={(event: any) => {
                onChangeHandler('stock', event.target.value, index);
              }}
              className={`col-span-full`}
              placeholder="Enter Stock here"
              value={item?.selectedSubVariations?.stock}
            />
          </div>
          {/* )} */}
        </div>
      ))}
      <Button
        onClick={() =>
          setSelectedVariations([...selectedVariations, { name: '' }])
        }
        variant="outline"
        className="col-span-full ml-auto w-auto"
      >
        <PiPlusBold className="me-2 h-4 w-4" /> Add Variant
      </Button>
    </FormGroup>
  );
}
