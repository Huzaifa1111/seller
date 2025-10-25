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
const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

export default function ProductCategories({
  className,
  categoriesDropdownList,
}: any) {
  const {
    watch,
    control,
    formState: { errors },
  } = useFormContext();

  const selectedCategoriesList = watch('categories');

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'categories',
  });

  const addCategory = useCallback(() => append([...[{}]]), [append]);

  return (
    <div>
      <FormGroup
        title="Product categories"
        description="Add your product categories here"
        className={cn(className)}
      >
        {fields?.map((item, index) => (
          <div key={item?.id} className="col-span-full flex gap-4 xl:gap-7">
            <Controller
              name={`categories.${index}.name`}
              control={control}
              render={({ field: { onChange, value } }) => (
                <Select
                  options={categoriesDropdownList}
                  value={value}
                  onChange={onChange}
                  label="Category"
                  className="col-span-full w-full @2xl:w-auto @2xl:flex-grow"
                  getOptionValue={(option) => ({ ...option })}
                  error={errors?.categories?.message as string}
                />
              )}
            />
            {!!selectedCategoriesList?.[index]?.name?.subCategories?.length && (
              <Controller
                name={`categories.${index}.name.selectedSubCategory`}
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Select
                    options={
                      selectedCategoriesList?.[index]?.name?.subCategories
                    }
                    value={value}
                    onChange={onChange}
                    label="Subcategories"
                    className="w-full @2xl:w-auto @2xl:flex-grow"
                    getOptionValue={(option) => ({ ...option })}
                  />
                )}
              />
            )}
            {fields.length > 1 && (
              <ActionIcon
                onClick={() => remove(index)}
                variant="flat"
                className="mt-7 shrink-0"
              >
                <TrashIcon className="h-4 w-4" />
              </ActionIcon>
            )}
          </div>
        ))}
        <Button
          onClick={addCategory}
          variant="outline"
          className="col-span-full ml-auto w-auto"
        >
          <PiPlusBold className="me-2 h-4 w-4" /> Add Category
        </Button>
      </FormGroup>
      <p className="pr-1 text-right text-[red]">
        {errors?.categories?.message && (errors?.categories?.message as string)}
      </p>
    </div>
  );
}
