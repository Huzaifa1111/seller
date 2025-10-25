import { Radio } from '@/components/ui/radio';

const typeOptions = [
  { label: "All", value: "all" },
  { label: "Fixed", value: "fixed" },
  { label: "Variable", value: "variable" }
];

export default function ForSaleFilter({
  selectedOption,
  setSelectedOption
}: {
  selectedOption: any;
  setSelectedOption: any;
}) {

  return (
    <div className="flex flex-col space-y-4">
      {
        typeOptions?.map?.(({ label, value }, index) => (
          <Radio
            key={index}
            labelClassName="text-gray-800 font-normal"
            label={label}
            name="type"
            value={value}
            checked={selectedOption?.type === value && true}
            onChange={(e) => {
              setSelectedOption({ ...selectedOption, type: e?.target?.value });
            }}
            inputClassName="dark:checked:!bg-gray-300 dark:checked:!border-gray-300 dark:focus:ring-gray-300 dark:focus:ring-offset-gray-0"
          />
        ))
      }
    </div>
  );
}
