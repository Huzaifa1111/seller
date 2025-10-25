import { useState } from 'react';
import { Radio } from '@/components/ui/radio';
import { useMedia } from '@/hooks/use-media';

export default function ForSaleFilter({
  selectedOption,
  setSelectedOption,
  onChangeHandler,
  setOpen,
}: {
  selectedOption: any;
  setSelectedOption: any;
  setOpen?: any;
  onChangeHandler?: any;
}) {
  const [selected, setSelected] = useState('');
  const isWide = useMedia('(min-width: 1537px)', false);

  return (
    <>
      <div className="flex flex-col space-y-4">
        <Radio
          key={`0`}
          labelClassName="text-gray-800 font-normal"
          label={'All'}
          name="type"
          value={'all'}
          // defaultChecked={""}
          checked={selectedOption?.type === 'all' && true}
          onChange={(e) => {
            setSelectedOption({ ...selectedOption, type: e.target.value });
          }}
          inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
        />
        <Radio
          key={`1`}
          labelClassName="text-gray-800 font-normal"
          label={'Fixed'}
          name="type"
          value={'fixed'}
          // defaultChecked={""}
          checked={selectedOption?.type === 'fixed' && true}
          onChange={(e) => {
            setSelectedOption({ ...selectedOption, type: e.target.value });
          }}
          inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
        />
        <Radio
          key={`2`}
          labelClassName="text-gray-800 font-normal"
          label={'Variable'}
          name="type"
          value={'variable'}
          // defaultChecked={""}
          checked={selectedOption?.type === 'variable' && true}
          onChange={(e) => {
            setSelectedOption({ ...selectedOption, type: e.target.value });
          }}
          inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
        />
      </div>
    </>
  );
}
