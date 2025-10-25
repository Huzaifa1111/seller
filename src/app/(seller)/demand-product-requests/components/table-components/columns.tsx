import Link from 'next/link';
import { PiWarning } from 'react-icons/pi';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { HeaderCell } from '@/components/ui/table';
import { Title, Text } from '@/components/ui/text';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Tooltip } from '@/components/ui/tooltip';
import { ActionIcon } from '@/components/ui/action-icon';
import TrashIcon from '@/components/icons/trash';
import PencilIcon from '@/components/icons/pencil';
import { useModal } from '@/app/shared/modal-views/use-modal';
import EditSnippetTemplateForm from '../edit-snippet-template-from';
import ViewSnippetTemplateForm from '../view-product-modal';
import DateCell from '@/components/ui/date-cell';
import EyeIcon from '@/components/icons/eye';
import Spinner from '@/components/ui/spinner';

type Columns = {
  selectedId: string;
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
  handleOrderLinkClick?: any;
};

function getStatusBadge(status: string) {
  switch (status?.toLowerCase()) {
    case 'pending':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">
            {status?.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </div>
      );
    case 'accepted':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">
            {status?.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </div>
      );
    case 'rejected':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">
            {status?.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </div>
      );
    case 'fullfilled':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">
            {status?.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">
            {status?.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        </div>
      );
  }
}

export const getColumns = ({
  selectedId,
  data,
  sortConfig,
  checkedItems,
  onDeleteItem,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  handleOrderLinkClick,
}: Columns) => [
  {
    title: (
      <div className="ps-2">
        <Checkbox
          title={'Select All'}
          onChange={handleSelectAll}
          checked={checkedItems?.length === data?.length}
          className="cursor-pointer"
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
          checked={checkedItems?.includes(row.id)}
          {...(onChecked && { onChange: () => onChecked(row.id) })}
        />
      </div>
    ),
  },
  {
    title: (
      <HeaderCell
        title="Name"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'name'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('name'),
    dataIndex: 'name',
    key: 'name',
    width: 300,
    render: (name: string) => name,
  },
  {
    title: (
      <HeaderCell
        title="Referrence Link"
        sortable
        ascending={
          sortConfig?.direction === 'asc' &&
          sortConfig?.key === 'referrenceLink'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('referrenceLink'),
    dataIndex: 'referrenceLink',
    key: 'referrenceLink',
    width: 300,
    render: (referrenceLink: string) => (
      <div className="w-[200px] truncate">{referrenceLink}</div>
    ),
  },
  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 300,
    render: (value: string) => getStatusBadge(value),
  },
  {
    title: (
      <HeaderCell
        title="Date Created"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'createdAt'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('createdAt'),
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 300,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: (
      <HeaderCell
        title="Date Modified"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'updatedAt'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('updatedAt'),
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    width: 300,
    render: (value: Date) => <DateCell date={value} />,
  },

  {
    title: <></>,
    dataIndex: 'action',
    key: 'action',
    width: 120,
    render: (_: string, row: any) => (
      <RenderAction
        selectedId={selectedId}
        row={row}
        onDeleteItem={onDeleteItem}
        handleOrderLinkClick={handleOrderLinkClick}
      />
    ),
  },
];

function RenderAction({
  selectedId,
  row,
  onDeleteItem,
  handleOrderLinkClick,
}: {
  selectedId: any;
  row: any;
  onDeleteItem: (id: string) => void;
  handleOrderLinkClick: any;
}) {
  const { openModal } = useModal();
  return (
    <>
      <div className="gap-3 pe-4">
        {row?.id === selectedId ? (
          <div className="flex items-center justify-center">
            <Spinner size="sm" />
          </div>
        ) : (
          <div className="flex items-center justify-end gap-3 pe-4">
            {row?.status === 'pending' && (
              <>
                <Tooltip
                  size="sm"
                  content={() => 'Edit'}
                  placement="top"
                  color="invert"
                >
                  <ActionIcon
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      openModal({
                        view: (
                          <EditSnippetTemplateForm
                            type="Update"
                            title="Request"
                            selectedProduct={row}
                          />
                        ),
                        customSize: '850px',
                      })
                    }
                  >
                    <PencilIcon className="h-4 w-4" />
                  </ActionIcon>
                </Tooltip>
                <Popover
                  placement="left"
                  className="z-50"
                  content={({ setOpen }) => (
                    <div className="w-56 pb-2 pt-1 text-left rtl:text-right">
                      <Title
                        as="h6"
                        className="mb-0.5 flex items-start text-sm sm:items-center"
                      >
                        <PiWarning className="text me-2 h-6 w-6" /> Delete
                        Record
                      </Title>
                      <Text className="mt-2 leading-relaxed">
                        Are you sure you want to delete this record?
                      </Text>
                      <div className="mt-2 flex items-center justify-end gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7"
                          onClick={() => setOpen(false)}
                        >
                          No
                        </Button>
                        <Button
                          size="sm"
                          className="h-7"
                          onClick={() => {
                            onDeleteItem(row.id);
                          }}
                        >
                          Yes
                        </Button>
                      </div>
                    </div>
                  )}
                >
                  <ActionIcon size="sm" variant="outline">
                    <TrashIcon className="h-4 w-4" />
                  </ActionIcon>
                </Popover>
              </>
            )}
            {/* view details */}
            <div className="flex items-center justify-end gap-3 pe-4">
              <Tooltip
                size="sm"
                content={() => 'View'}
                placement="top"
                color="invert"
              >
                <Link
                  href="#"
                  onClick={() =>
                    openModal({
                      view: (
                        <ViewSnippetTemplateForm
                          type="Update"
                          title="Request"
                          selectedProduct={row}
                        />
                      ),
                      customSize: '850px',
                    })
                  }
                >
                  <ActionIcon size="sm" variant="outline" aria-label={'View'}>
                    <EyeIcon className="h-4 w-4" />
                  </ActionIcon>
                </Link>
              </Tooltip>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
