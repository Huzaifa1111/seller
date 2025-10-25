import { Text } from '@/components/ui/text';
import { DatePicker } from '@/components/ui/datepicker';

export default function DateFilter({
  selectedOption,
  setSelectedOption,
}: {
  selectedOption: any;
  setSelectedOption: any;
  setOpen?: any;
}) {
  return (
    <>
      <div className="w-full">
        <div className="w-full">
          <div className="mb-5 w-full">
            <Text as="span" className="mb-2 mt-2.5 block text-sm">
              From
            </Text>
            <DatePicker
              onChange={(date: Date) =>
                setSelectedOption({
                  ...selectedOption,
                  fromDate: date,
                })
              }
              selectsEnd
              value={selectedOption?.fromDate}
              selected={selectedOption?.fromDate}
              placeholderText="Select Date"
              className="w-full"
            />
          </div>
          <div>
            <Text as="span" className="mb-2 block text-sm">
              To
            </Text>
            <DatePicker
              selected={selectedOption?.toDate}
              onChange={(date: Date) =>
                setSelectedOption({
                  ...selectedOption,
                  toDate: date,
                })
              }
              value={selectedOption?.toDate}
              selectsEnd
              placeholderText="Select Date"
            />
          </div>
        </div>
      </div>
    </>
  );
}
