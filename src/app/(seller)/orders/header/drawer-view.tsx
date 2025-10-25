'use client'

import PriceFilter from './price-filter';
import DateFilter from './date';
import SelectLoader from '@/components/loader/select-loader';
import dynamic from 'next/dynamic';
import { Input } from '@/components/ui/input';

const Select = dynamic(() => import('@/components/ui/select'), {
  ssr: false,
  loading: () => <SelectLoader />,
});

const statusOptions = [
  { name: "Pending", value: "pending" },
  { name: "Processing", value: "processing" },
  { name: "Completed", value: "completed" },
  { name: "Cancelled", value: "cancelled" },
  { name: "Refunded", value: "refunded" },
];

const paymentMethodsOptions = [
  { name: "COD", value: "cod" },
  { name: "Online", value: "online" },
];

export default function FilterDrawerView({ selectedOption, setSelectedOption }: any) {

  return (
    <div className="space-y-9">
      <Select
        name='status'
        options={statusOptions}
        value={selectedOption?.status}
        onChange={(e: string) => {
          setSelectedOption({ ...selectedOption, status: e?.toLowerCase() });
        }}
        label="Status"
        getOptionValue={(option) => option?.name}
      />
      <PriceFilter
        selectedOption={selectedOption}
        setSelectedOption={setSelectedOption}
      />
      <DateFilter
        selectedOption={selectedOption}
        setSelectedOption={setSelectedOption}
      />
      <Input
        label={``}
        key="2"
        name={'orderFileId'}
        placeholder={`Order File Id`}
        labelClassName="font-medium text-gray-900 dark:text-white capitalize"
        value={selectedOption?.maxPrice}
        onChange={(e) => {
          setSelectedOption({ ...selectedOption, orderFileId: e.target.value });
        }}
      />
      <Select
        name='paymentMethod'
        options={paymentMethodsOptions}
        value={selectedOption?.paymentMethod}
        onChange={(e: string) => {
          setSelectedOption({ ...selectedOption, paymentMethod: e?.toLowerCase() });
        }}
        placeholder={`Select`}
        label="Payment Method"
        getOptionValue={(option) => option?.name}
      />
    </div>
  );
}
