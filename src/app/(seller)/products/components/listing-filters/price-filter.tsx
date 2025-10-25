import { PiMinus } from 'react-icons/pi';
import { Input } from '@/components/ui/input';

export default function PriceFilter({
  selectedOption,
  setSelectedOption,
  setOpen,
}: {
  selectedOption: any;
  setSelectedOption: any;
  setOpen?: any;
}) {
  return (
    <>
      <div className="grid grid-cols-[1fr_12px_1fr] items-center gap-3">
        <Input
          label={``}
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
        <PiMinus className="relative w-3 flex-shrink-0" />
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
