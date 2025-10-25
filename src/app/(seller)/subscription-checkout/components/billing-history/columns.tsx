'use client';

import { PiEyeBold } from 'react-icons/pi';
import { HeaderCell } from '@/components/ui/table';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import CancePaymentModal from '@/app/shared/subscription-checkout-modal/cancelPayment';
import Link from 'next/link';

const statusColors = {
  active: 'success',
  canceled: 'secondary',
};

function epochToHumanReadable(epochMilliseconds: any) {
  // Create a new Date object with the epoch milliseconds
  const date = new Date(epochMilliseconds * 1000);
  // Format the date as a string in your desired format
  const formattedDate = date.toLocaleString(); // This will return the date in the default local time zone and format

  return formattedDate;
}

const dateHandler = (value: any) => {
  const epochMilliseconds = value; // Replace this with your epoch milliseconds
  const formattedDate = epochToHumanReadable(epochMilliseconds);
  return formattedDate;
};

type Columns = {
  allTableRecords: any[];
  sortConfig?: any;
  customerId?: any;
  setLastIndexId?: any;
  openModal?: any;
  handleSelectAll: any;
  setHistoryData?: any;
  checkedItems: string[];
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

export const getColumns = ({
  allTableRecords,
  sortConfig,
  checkedItems,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  customerId,
  openModal,
  setLastIndexId,
  setHistoryData,
}: Columns) => [
  {
    title: <HeaderCell title="Name" />,
    dataIndex: 'name',
    key: 'name',
    width: 300,
    render: (_: any, row: any) => {
      return (
        <Title as="h6" className="mb-0.5 !text-sm font-medium text-gray-700">
          {row?.name}
        </Title>
      );
    },
  },
  {
    title: <HeaderCell title="Amount" />,
    dataIndex: 'amount_paid',
    key: 'amount_paid',
    width: 130,
    render: (value: any) => (
      <span className="text-gray-700">{value + ' AED'}</span>
    ),
  },

  {
    title: <HeaderCell title="Current Period Start" />,
    dataIndex: 'current_period_start',
    key: 'current_period_start',
    width: 200,
    render: (value: Date) => (
      <Text className="mb-1 font-medium text-gray-700 text-gray-700">
        {dateHandler(value)}
      </Text>
    ),
  },
  {
    title: <HeaderCell title="Current Period End" />,
    dataIndex: 'current_period_end',
    key: 'current_period_end',
    width: 200,
    render: (value: Date) => (
      <Text className="mb-1 font-medium text-gray-700 text-gray-700">
        {dateHandler(value)}
      </Text>
    ),
  },
  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 150,
    render: (status: any) => (
      <Button
        size="sm"
        tag="span"
        variant="outline"
        rounded="pill"
        className="w-[90px] font-medium"
        // @ts-expect-error
        color={statusColors[status]}
      >
        {status?.toUpperCase()}
      </Button>
    ),
  },
  {
    title: <></>,
    dataIndex: 'action',
    key: 'action',
    width: 200,
    render: (_: string, row: any) => (
      <div className="flex flex-col">
        <Link
          href={row.invoice_pdf}
          target="_blank"
          className="flex w-full items-center justify-start rounded-full border px-4 py-2.5 focus:outline-none"
        >
          <PiEyeBold className="mx-2 h-4 w-6 text-gray-500" />
          View Invoice
        </Link>
        {row?.status === 'active' && (
          <Button
            className="mt-1 text-center flex w-full items-center justify-center rounded-full px-4 py-2.5 focus:outline-none"
            onClick={() =>
              openModal({
                view: (
                  <CancePaymentModal
                    payload={{
                      customerId: customerId,
                      subscriptionId: row?.id,
                    }}
                    setHistoryData={setHistoryData}
                    setLastIndexId={setLastIndexId}
                  />
                ),
              })
            }
          >
            Cancel Subscription
          </Button>
        )}
      </div>
    ),
  },
];
