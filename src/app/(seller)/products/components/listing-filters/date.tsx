import { Text } from '@/components/ui/text';
import { DatePicker } from '@/components/ui/datepicker';

export default function AccommodationFilter({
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
      <div className="w-full">
        <div className="w-full">
          <div className="mb-5 w-full">
            <Text as="span" className="mb-2 mt-2.5 block text-sm">
              Start Date
            </Text>
            <DatePicker
              onChange={(date: Date) => {
                setSelectedOption({
                  ...selectedOption,
                  startDate: date,
                });
                // setStartDate(date);
              }}
              selectsEnd
              value={selectedOption?.startDate}
              selected={selectedOption?.startDate}
              placeholderText="Select Date"
              className="w-full"
            />
          </div>
          <div>
            <Text as="span" className="mb-2 block text-sm">
              End Date
            </Text>
            <DatePicker
              selected={selectedOption?.endDate}
              onChange={(date: Date) => {
                setSelectedOption({
                  ...selectedOption,
                  endDate: date,
                });
              }}
              value={selectedOption?.endDate}
              selectsEnd
              placeholderText="Select Date"
            />
          </div>
        </div>
      </div>
    </>
  );
}
