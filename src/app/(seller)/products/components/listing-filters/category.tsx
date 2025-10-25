import { useState } from 'react';
import SelectBox from '@/components/ui/select';

export default function MaxHOAFilter({
  selectedOption,
  setSelectedOption,
  allCategories,
}: {
  selectedOption: any;
  setSelectedOption: any;
  allCategories: any;
}) {
  return (
    <SelectBox
      selectClassName="w-full"
      label="Category"
      labelClassName="text-start text-sm 2xl:text-base font-semibold text-gray-900 mb-5 font-lexend"
      placeholder="Select Category"
      options={allCategories}
      value={selectedOption?.category?.name}
      onChange={(value: string) => {
        const selectedRecord = allCategories?.find(
          (item: any) => item._id === value
        );
        setSelectedOption({
          ...selectedOption,
          category: selectedRecord,
        });
      }}
      getOptionValue={(option) => option._id}
      displayValue={(selected) =>
        allCategories?.find((mhoa: any) => mhoa.name === selected)?.name ?? ''
      }
    />
  );
}
