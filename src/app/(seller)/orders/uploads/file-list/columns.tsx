'use client';

import Image from 'next/image';
import dayjs from 'dayjs';
import {
  PiDownloadBold,
  PiDotsThreeOutlineVerticalFill,
  PiShareFat,
  PiTrashSimple,
  PiEye,
  PiInfo,
} from 'react-icons/pi';
import { HeaderCell } from '@/components/ui/table';
import { Title, Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import { ActionIcon } from '@/components/ui/action-icon';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import Favorite from '../favorite';
import ViewSnippetTemplateForm from '../view-status-info';
import Spinner from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

type Columns = {
  data: any;
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
  selectedId?: any;
  downloadFileHandler?: any;
  setSelectedId?: any;
  openModal?: any;
};

// get status badge
function getStatusBadge(status: string) {
  switch (status?.toString()) {
    case 'pending':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">Pending</Text>
        </div>
      );
    case 'accepted':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Accepted</Text>
        </div>
      );
    case 'rejected':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">Rejected</Text>
        </div>
      );
    case 'partial_completed':
      return (
        <div className="flex items-center">
          <Badge color="secondary" renderAsDot />
          <Text className="ms-2 font-medium text-[#7928ca]">
            Partial Completed
          </Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">N/A</Text>
        </div>
      );
  }
}

// function getStatusBadge(status: string) {
//   switch (status?.toLowerCase()) {
//     case 'pending':
//       return (
//         <div className="flex items-center">
//           <Badge color="warning" renderAsDot />
//           <Text className="ms-2 font-medium text-orange-dark">{status}</Text>
//         </div>
//       );
//     case 'accepted' || 'processing' || 'completed':
//       return (
//         <div className="flex items-center">
//           <Badge color="success" renderAsDot />
//           <Text className="ms-2 font-medium text-green-dark">{status}</Text>
//         </div>
//       );
//     case 'cancelled' || 'rejected':
//       return (
//         <div className="flex items-center">
//           <Badge color="danger" renderAsDot />
//           <Text className="ms-2 font-medium text-red-dark">{status}</Text>
//         </div>
//       );
//     default:
//       return (
//         <div className="flex items-center">
//           <Badge renderAsDot className="bg-gray-400" />
//           <Text className="ms-2 font-medium text-gray-600">{status}</Text>
//         </div>
//       );
//   }
// }

export const getColumns = ({
  data,
  sortConfig,
  checkedItems,
  onDeleteItem,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  selectedId,
  downloadFileHandler,
  setSelectedId,
  openModal,
}: Columns) => [
  {
    title: (
      <div className="ps-2">
        <Checkbox
          className="cursor-pointer"
          checked={checkedItems.length === data.length}
          onChange={handleSelectAll}
        />
      </div>
    ),
    dataIndex: 'checked',
    key: 'checked',
    width: 30,
    render: (_: any, row: any) => (
      <div className="inline-flex ps-2">
        <Checkbox
          className="cursor-pointer"
          checked={checkedItems.includes(row.id)}
          {...(onChecked && { onChange: () => onChecked(row.id) })}
        />
      </div>
    ),
  },
  {
    title: <HeaderCell title="Name" />,
    dataIndex: 'file',
    key: 'file',
    width: 250,
    render: (file: any, row: any) => (
      <div className="flex items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
          <Image
            src={file.avatar}
            className="aspect-square"
            width={26}
            height={26}
            alt=""
          />
        </div>
        <div className="ml-3 rtl:ml-0 rtl:mr-3">
          <Title as="h6" className="mb-0.5 !text-sm font-medium">
            {file.name}
          </Title>
        </div>
      </div>
    ),
  },
  {
    title: <HeaderCell title="File Original Name" />,
    dataIndex: 'file',
    key: 'file',
    width: 200,
    render: (value: any) => (
      <span className="text-gray-500">{value?.fileOriginalName}</span>
    ),
  },
  {
    title: <HeaderCell title="Order Type" />,
    dataIndex: 'ordersType',
    key: 'ordersType',
    width: 200,
    render: (value: any) => {
      return (
        <span className="capitalize text-gray-500">{value.toUpperCase()}</span>
      );
    },
  },

  {
    title: <HeaderCell title="File Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 150,
    render: (value: any) => getStatusBadge(value),
    // render: (value: any) => {
    //   {
    //     return (
    //       <div
    //         className={value == 'pending' ? '' : 'text-green'}
    //         style={{ fontWeight: 'bolder' }}
    //       >
    //         {value}
    //       </div>
    //     );
    //   }
    // },
  },
  {
    title: (
      <HeaderCell
        title="Date"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'modified'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('modified'),
    dataIndex: 'modified',
    key: 'modified',
    width: 180,
    render: (value: Date) => (
      <>
        <Text className="mb-1 text-gray-500">
          {dayjs(value).format('DD MMM YYYY HH:mm:ss')}
        </Text>
      </>
    ),
  },
  {
    title: <></>,
    dataIndex: 'action',
    key: 'action',
    width: 100,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-end gap-3">
        {row?.id === selectedId ? (
          <div className="flex items-center justify-center">
            <Spinner size="sm" />
          </div>
        ) : (
          <>
            {row?.status !== 'pending' && (
              <Link
                href="#"
                onClick={() =>
                  openModal({
                    view: (
                      <ViewSnippetTemplateForm
                        type="Update"
                        title="Request"
                        orderFile={row}
                      />
                    ),
                    customSize: '850px',
                  })
                }
              >
                <ActionIcon
                  size="sm"
                  variant="outline"
                  aria-label={'status info'}
                >
                  <PiInfo className="h-[20px] w-[20px] cursor-pointer text-[#f5a622]" />{' '}
                </ActionIcon>
              </Link>
            )}
            {/* <Favorite /> */}
            <Popover
              placement="left"
              className="z-50 min-w-[140px] px-2 dark:bg-gray-100 [&>svg]:dark:fill-gray-100"
              content={() => (
                <div className="text-gray-900">
                  <Button
                    variant="text"
                    className="flex w-full items-center justify-start px-2 py-2 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                    // onClick={() => setSelectedId(row?.id)}
                    onClick={() => {
                      setSelectedId(row?.id);
                      downloadFileHandler(row?.id);
                    }}
                  >
                    <PiDownloadBold className="mr-2 h-5 w-5 text-gray-500" />
                    Download
                  </Button>

                  {row?.status === 'pending' && (
                    <Button
                      variant="text"
                      className="flex w-full items-center justify-start px-2 py-2 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                      onClick={() => onDeleteItem(row.id)}
                    >
                      <PiTrashSimple className="mr-2 h-5 w-5 text-gray-500" />
                      Delete
                    </Button>
                  )}
                </div>
              )}
            >
              <div className="flex items-center">
                <div>
                  <ActionIcon variant="text">
                    <PiDotsThreeOutlineVerticalFill className="h-[18px] w-[18px] text-gray-500" />
                  </ActionIcon>
                </div>
              </div>
            </Popover>
          </>
        )}
      </div>
    ),
  },
];
