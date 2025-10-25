'use client';

import dynamic from 'next/dynamic';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import FormGroup from '@/components/form-group';
import cn from '@/utils/class-names';
import { useCallback } from 'react';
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
  variationsDropdownList,
}: any) {
  const {
    register,
    watch,
    control,
    formState: { errors },
  } = useFormContext();

  const selectedVariationsList = watch('variations');

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'variations',
  });

  const addVariant = useCallback(() => append([...[{}]]), [append]);

  return (
    <FormGroup
      title="Variant Options"
      description="Add your product variants here"
      className={cn(className)}
    >
      {fields?.map((item, index) => (
        <div key={item?.id} className="col-span-full flex gap-4 flex-col xl:gap-7">
          <div className="flex gap-4 xl:gap-7">
            <Controller
              name={`variations.${index}.name`}
              control={control}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={variationsDropdownList}
                  value={value}
                  onChange={onChange}
                  label="Variant"
                  className="!basis-full w-full @2xl:w-auto @2xl:flex-grow"
                  getOptionValue={(option) => ({ ...option })}
                  error={errors?.variations?.message as string}
                />
              )}
            />
            {fields?.length > 1 && (
              <ActionIcon
                onClick={() => remove(index)}
                variant="flat"
                className="mt-7 shrink-0"
              >
                <TrashIcon className="h-4 w-4" />
              </ActionIcon>
            )}
          </div>

          {!!selectedVariationsList?.[index]?.name && (
            <div className='flex gap-4 xl:gap-7'>
              {!!selectedVariationsList?.[index]?.name?.subVariations
                ?.length && (
                  <Controller
                    name={`variations.${index}.name.selectedSubVariations`}
                    control={control}
                    render={({ field: { onChange, value } }) => (
                      <Select
                        options={
                          selectedVariationsList?.[index]?.name?.subVariations
                        }
                        value={value}
                        onChange={onChange}
                        label="Sub Variant"
                        className="w-full @2xl:w-auto @2xl:flex-grow"
                        getOptionValue={(option) => ({ ...option })}
                      />
                    )}
                  />
                )}

              <Input
                label="Price"
                placeholder="Enter price here"
                {...register(`variations.${index}.name.selectedSubVariations.price`)}
                type="number"
              />

              <Input
                label="Sale Price"
                placeholder="Enter sale price here"
                {...register(`variations.${index}.name.selectedSubVariations.salePrice`)}
                type="number"
              />

              <Input
                type="number"
                label="Stock"
                className={`col-span-full`}
                placeholder="Enter Stock here"
                {...register(
                  `variations.${index}.name.selectedSubVariations.stock`
                )}
              />
            </div>
          )}
        </div>
      ))}
      <Button
        onClick={addVariant}
        variant="outline"
        className="col-span-full ml-auto w-auto"
      >
        <PiPlusBold className="me-2 h-4 w-4" /> Add Variant
      </Button>
    </FormGroup>
  );
}
