import { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import { Tooltip } from '@/components/ui/tooltip';
import DeletePopover from '@/app/shared/delete-popover';
import DateCell from '@/components/ui/date-cell';
import { Badge } from 'rizzui';
import { Text } from '@/components/ui/text';
import Link from 'next/link';
import { ActionIcon } from '@/components/ui/action-icon';
import PencilIcon from '@/components/icons/pencil';
import EyeIcon from '@/components/icons/eye';
import { sellerRoutes } from '@/config/routes';
import { Checkbox } from '@/components/ui/checkbox';

type Columns = {
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onChecked?: (id: string) => void;
};

// get status badge
function getStatusBadge(status: string) {
  switch (status?.toString()) {
    case '0':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-orange-dark">Pending</Text>
        </div>
      );
    case '1':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <Text className="ms-2 font-medium text-green-dark">Active</Text>
        </div>
      );
    case '2':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <Text className="ms-2 font-medium text-red-dark">Inactive</Text>
        </div>
      );
    case '3':
      return (
        <div className="flex items-center">
          <Badge color="info" renderAsDot />
          <Text className="ms-2 font-medium text-blue-dark">Coming soon</Text>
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

export const getColumns = ({
  data,
  checkedItems,
  onDeleteItem,
  handleSelectAll,
  onChecked,
}: Columns) => [
    {
      title: (
        <div className="ps-2">
          <Checkbox
            className="cursor-pointer"
            checked={checkedItems?.length === data?.length}
            onChange={handleSelectAll}
          />
        </div>
      ),
      dataIndex: 'checked',
      key: 'checked',
      width: 50,
      render: (_: any, row: any) => (
        <div className="inline-flex ps-2">
          <Checkbox
            className="cursor-pointer"
            checked={checkedItems?.includes(row?.id)}
            {...(onChecked && { onChange: () => onChecked(row?.id) })}
          />
        </div>
      ),
    },
    {
      title: <HeaderCell title="Date" />,
      dataIndex: 'date',
      key: 'date',
      width: 250,
      render: (value: Date) => <DateCell date={value} />,
    },
    {
      title: <HeaderCell title="Product" />,
      dataIndex: 'product',
      key: 'product',
      width: 550,
      render: (product: any) => (
        <AvatarCard
          src={product?.avatar ?? ''}
          name={product?.name ?? 'N/A'}
          description={product?.description}
          avatarProps={{
            name: product?.name ?? 'N/A',
            size: 'lg',
            className: 'rounded-lg',
          }}
        />
      ),
    },
    {
      title: <HeaderCell title="SKU" />,
      dataIndex: 'sku',
      key: 'sku',
      width: 300,
      render: (sku: string) => sku,
    },
    {
      title: <HeaderCell title="Stock" />,
      dataIndex: 'stock',
      key: 'stock',
      width: 300,
      render: (stock: string) => stock,
    },
    {
      title: <HeaderCell title="price" />,
      dataIndex: 'product',
      key: 'product',
      width: 300,
      render: (_: string, row: any) => (
        <div className="">
          {row?.type === 'variable' ? 'Starting From:' : ''}{' '}
          {row?.salePrice <= 0 ? (
            row?.price + ' ' + row?.currency
          ) : (
            <>
              {row?.salePrice || 0.00}
              {' ' + row?.currency}
              <br />
              <del className="">
                {row?.price}
                {' ' + row?.currency}
              </del>
            </>
          )}
        </div>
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
      // Need to avoid this issue -> <td> elements in a large <table> do not have table headers.
      title: <HeaderCell title="Actions" className="opacity-0" />,
      dataIndex: 'action',
      key: 'action',
      width: 120,
      render: (_: string, row: any) => (
        <div className="flex items-center justify-end gap-3 pe-4">
          <Tooltip
            size="sm"
            content={() => 'Edit Product'}
            placement="top"
            color="invert"
          >
            <Link href={sellerRoutes?.editMyProduct(row?.id)}>
              <ActionIcon size="sm" variant="outline" aria-label={'Edit Product'}>
                <PencilIcon className="h-4 w-4" />
              </ActionIcon>
            </Link>
          </Tooltip>
          <Tooltip
            size="sm"
            content={() => 'View Product'}
            placement="top"
            color="invert"
          >
            <Link href={`/my-products/${row?.id}`}>
              <ActionIcon size="sm" variant="outline" aria-label={'View Product'}>
                <EyeIcon className="h-4 w-4" />
              </ActionIcon>
            </Link>
          </Tooltip>
          <DeletePopover
            title={`Delete the product`}
            description={`Are you sure you want to delete this #${row?.id} product?`}
            onDelete={() => onDeleteItem(row?.id)}
          />
        </div>
      ),
    },
  ];
