'use client';

import { Title } from '@/components/ui/text';
import { Input } from '@/components/ui/input';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import ViewSwitcher from '@/app/shared/file/manager/view-switcher';
import FilterDropDown from './filter-dropdown';

export default function FileFilters({
  filters,
  updateFilter,
  onSearch,
  searchTerm,
  setSelectedStatus,
  selectedStatus,
}: {
  filters?: { [key: string]: any };
  updateFilter?: (columnId: string, filterValue: string | any[]) => void;
  onSearch: (searchTerm: string) => void;
  searchTerm: string;
  setSelectedStatus: any;
  selectedStatus: any;
}) {
  return (
    <div className="mb-4 flex flex-col items-center md:flex-row">
      {/* <Title
        as="h4"
        className="order-1 basis-1/2 md:order-1 md:me-3 md:basis-auto"
      >
        All Files
      </Title> */}
      <div className=" order-3 mb-2 mt-4 flex w-full  items-center gap-2 md:order-2 md:mt-0 ">
        {/* <FileTypeDropdown updateFilter={updateFilter} /> */}

        <Input
          type="search"
          placeholder="Search file..."
          value={searchTerm}
          onClear={() => onSearch('')}
          onChange={(event) => onSearch(event.target.value)}
          prefix={<PiMagnifyingGlassBold className="h-[18px] w-[18px]" />}
          className="mx-2 w-full @md:block sm:mx-0 md:w-[250px]"
          inputClassName="h-[44px]"
          rounded="lg"
          clearable
        />
      </div>

      <div className="order-2 ml-auto mr-2 flex basis-1/2 items-center justify-end gap-3 md:order-3 md:mr-0 md:basis-auto	md:gap-5">
        <FilterDropDown
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />
        <ViewSwitcher />
      </div>
    </div>
  );
}
