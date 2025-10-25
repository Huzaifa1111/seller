import { PiMinus } from 'react-icons/pi';
import { Input } from '@/components/ui/input';

export default function PriceFilter({
  selectedOption,
  setSelectedOption,
}: {
  selectedOption: any;
  setSelectedOption: any;
}) {
  return (
    <>
      <div className="grid grid-cols-[1fr_12px_1fr] items-end gap-3">
        <Input
          label={`Price`}
          key="1"
          placeholder={`Min`}
          name={'minPrice'}
          labelClassName="font-medium text-gray-900 dark:text-white capitalize"
          value={
            selectedOption?.minPrice !== '' ? selectedOption?.minPrice : ''
          }
          defaultValue={selectedOption?.minPrice}
          onChange={(e) => {
            setSelectedOption({ ...selectedOption, minPrice: e.target.value });
          }}
        />
        <PiMinus className="relative w-3 flex-shrink-0 mb-3" />
        <Input
          label={``}
          key="2"
          name={'maxPrice'}
          placeholder={`Max`}
          labelClassName="font-medium text-gray-900 dark:text-white capitalize"
          value={selectedOption?.maxPrice}
          onChange={(e) => {
            setSelectedOption({ ...selectedOption, maxPrice: e.target.value });
          }}
        />
      </div>
    </>
  );
}
