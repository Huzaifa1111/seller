// import {
//   InitialStateType,
//   filterOptions,
//   getOptionByValue,
// } from './filter-utils';
import { Button } from '@/components/ui/button';
import Select from '@/components/ui/select';
import cn from '@/utils/class-names';
import { PiTrashDuotone } from 'react-icons/pi';

export default function Filter({
  className,
  selectedStatus,
  setSelectedStatus,
}: {
  className?: string;
  selectedStatus?: any;
  setSelectedStatus?: any;
}) {
  const options = [
    {
      value: 'all',
      name: 'All',
      id: 1,
    },
    {
      value: 'accepted',
      name: 'Accepted',
      id: 2,
    },
    {
      value: 'pending',
      name: 'Pending',
      id: 3,
    },
    {
      value: 'rejected',
      name: 'Rejected',
      id: 4,
    },
  ];

  const nameHandler = () => {
    if (selectedStatus === 'all') {
      return 'All';
    }
    if (selectedStatus === 'accepted') {
      return 'Accepted';
    }
    if (selectedStatus === 'pending') {
      return 'Pending';
    }
    if (selectedStatus === 'rejected') {
      return 'Rejected';
    }
  };

  return (
    <div className={cn('flex', className)}>
      {selectedStatus !== 'all' && (
        <Button
          type="button"
          className="mr-2 h-[42px] rounded-full !outline-none lg:flex"
          variant="flat"
          onClick={() => {
            setSelectedStatus('all');
          }}
        >
          <PiTrashDuotone className="me-2 h-5 w-5" />
          Clear
        </Button>
      )}
      <Select
        placeholder={'Filter'}
        selectClassName="h-[42px] pl-5 pr-3.5 min-w-[150px] rounded-full !outline-none"
        dropdownClassName="p-1.5"
        optionClassName="h-9"
        options={options}
        onChange={(option: any) => {
          if (option.value !== selectedStatus) {
            setSelectedStatus(option.value);
          }
        }}
        value={nameHandler()}
      />
    </div>
  );
}
