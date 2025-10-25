'use client';

import {
  PiDownloadBold,
  PiDotsThreeOutlineVerticalFill,
  PiShareFat,
  PiTrashSimple,
  PiEye,
  PiInfo,
} from 'react-icons/pi';
import Image from 'next/image';
import { ActionIcon } from '@/components/ui/action-icon';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { Title, Text } from '@/components/ui/text';
import Favorite from '@/app/shared/file/manager/favorite';
import cn from '@/utils/class-names';
import Spinner from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import { useModal } from '@/app/shared/modal-views/use-modal';
import ViewSnippetTemplateForm from '../view-status-info';
import Link from 'next/link';

export default function Grid({
  data,
  onDeleteItem,
  selectedId,
  downloadFileHandler,
}: {
  data: object[];
  onDeleteItem: (id: string) => void;
  selectedId?: any;
  downloadFileHandler?: any;
}) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-5 @md:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4 @7xl:grid-cols-5">
        {data?.map((item: any, index: number) => {
          return (
            <Card
              item={item}
              key={index}
              onDeleteItem={onDeleteItem}
              selectedId={selectedId}
              downloadFileHandler={downloadFileHandler}
            />
          );
        })}
      </div>
    </div>
  );
}

function getStatusBadge(status: string) {
  switch (status?.toLowerCase()) {
    case 'pending':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">{status}</Text>
        </div>
      );
    case 'accepted' || 'processing' || 'completed':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">{status}</Text>
        </div>
      );
    case 'cancelled' || 'rejected':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">{status}</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">{status}</Text>
        </div>
      );
  }
}

export function Card({
  item,
  onDeleteItem,
  className,
  selectedId,
  downloadFileHandler,
}: {
  item: any;
  onDeleteItem: (id: string) => void;
  className?: string;
  selectedId?: any;
  downloadFileHandler?: any;
}) {
  const { openModal } = useModal();
  return (
    <div
      className={cn(
        'relative rounded-lg border border-gray-200 bg-gray-0 p-5 shadow-sm transition-all hover:z-50 hover:-translate-y-1 hover:shadow-lg dark:bg-gray-50',
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
        <Image
          src={item.file.avatar}
          className="aspect-square"
          width={26}
          height={26}
          alt=""
        />
      </div>
      <Title
        as="h4"
        className="mb-1 truncate text-sm font-medium text-gray-800"
      >
        {item?.file?.name}
      </Title>
      <ul className="flex  list-inside gap-3.5">
        <li className="list-none text-sm text-gray-500">{item?.ordersType}</li>
        <li className="text-sm text-gray-500">
          {getStatusBadge(item?.status)}{' '}
        </li>
      </ul>
      <div className="absolute top-3 flex ltr:right-2 rtl:left-2">
        <Favorite />
        {item?.id === selectedId ? (
          <div className="pt-2">
            <Spinner size="sm" />
          </div>
        ) : (
          <Popover
            placement="left"
            className="z-[99] min-w-[140px] px-0 dark:bg-gray-100 [&>svg]:dark:fill-gray-100"
            content={({ setOpen }) => (
              <div className="px-2 text-gray-900">
                {/* <Button
                variant="text"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-start px-2 py-2.5 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
              >
                <PiCopySimple className="mr-2 h-5 w-5 text-gray-500" />
                Copy
              </Button> */}
                <Button
                  variant="text"
                  onClick={() => {
                    downloadFileHandler(item?.id);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-start px-2 py-2.5 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                >
                  <PiDownloadBold className="mr-2 h-5 w-5 text-gray-500" />
                  Download
                </Button>
                {item?.status === 'pending' && (
                  <Button
                    variant="text"
                    className="flex w-full items-center justify-start px-2 py-2.5 hover:bg-gray-100 focus:outline-none dark:hover:bg-gray-50"
                    onClick={() => {
                      onDeleteItem(item.id);
                      setOpen(false);
                    }}
                  >
                    <PiTrashSimple className="mr-2 h-5 w-5 text-gray-500" />
                    Delete
                  </Button>
                )}
                {item?.status !== 'pending' && (
                  <Link
                    href="#"
                    className="my-1 flex items-center pl-1"
                    onClick={() =>
                      openModal({
                        view: (
                          <ViewSnippetTemplateForm
                            type="Update"
                            title="template"
                            orderFile={item}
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
                      <PiInfo className="h-[20px] w-[20px] cursor-pointer text-gray-500" />
                    </ActionIcon>
                    <span className="ml-1">Status Info</span>
                  </Link>
                )}
              </div>
            )}
          >
            <ActionIcon title={'More Options'} variant="text">
              <PiDotsThreeOutlineVerticalFill className="h-5 w-5 text-gray-500" />
            </ActionIcon>
          </Popover>
        )}
      </div>
    </div>
  );
}
