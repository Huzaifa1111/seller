import { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import { Tooltip } from '@/components/ui/tooltip';
import { Badge } from 'rizzui';
import { Text } from '@/components/ui/text';
import Link from 'next/link';
import { ActionIcon } from '@/components/ui/action-icon';
import EyeIcon from '@/components/icons/eye';
import { Checkbox } from '@/components/ui/checkbox';
import { PiMagnifyingGlassBold, PiClockCountdown, PiCheckCircle, PiXCircle, PiArrowClockwise } from 'react-icons/pi';
import { orderSync, Order } from '@/utils/order-sync';
import { useEffect, useState } from 'react';
import { FormatDate } from '@/components/ui/format-date';

type Columns = {
  data: any[];
  handleSelectAll: any;
  checkedItems: string[];
  onChecked?: (id: string) => void;
};

// Enhanced status badge with real-time indicators
function getStatusBadge(status: string) {
  switch (status?.toString().toLowerCase()) {
    case 'pending':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <PiClockCountdown className="ms-1 h-3 w-3 text-orange-600" />
          <Text className="ms-2 font-medium text-orange-dark">PENDING</Text>
        </div>
      );
    case 'confirmed':
      return (
        <div className="flex items-center">
          <Badge color="primary" renderAsDot />
          <Text className="ms-2 font-medium text-blue-dark">CONFIRMED</Text>
        </div>
      );
    case 'processing':
      return (
        <div className="flex items-center">
          <Badge color="secondary" renderAsDot />
          <PiArrowClockwise className="ms-1 h-3 w-3 text-purple-600" />
          <Text className="ms-2 font-medium text-purple-dark">PROCESSING</Text>
        </div>
      );
    case 'shipped':
      return (
        <div className="flex items-center">
          <Badge color="info" renderAsDot />
          <Text className="ms-2 font-medium text-blue-dark">SHIPPED</Text>
        </div>
      );
    case 'out_for_delivery':
      return (
        <div className="flex items-center">
          <Badge color="info" renderAsDot className="animate-pulse" />
          <Text className="ms-2 font-medium text-indigo-dark">OUT FOR DELIVERY</Text>
        </div>
      );
    case 'delivered':
    case 'completed':
      return (
        <div className="flex items-center">
          <Badge color="success" renderAsDot />
          <PiCheckCircle className="ms-1 h-3 w-3 text-green-600" />
          <Text className="ms-2 font-medium text-green-dark">DELIVERED</Text>
        </div>
      );
    case 'cancelled':
      return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />
          <PiXCircle className="ms-1 h-3 w-3 text-red-600" />
          <Text className="ms-2 font-medium text-red-dark">CANCELLED</Text>
        </div>
      );
    case 'refunded':
      return (
        <div className="flex items-center">
          <Badge color="warning" renderAsDot />
          <Text className="ms-2 font-medium text-yellow-dark">REFUNDED</Text>
        </div>
      );
    case 'on_hold':
      return (
        <div className="flex items-center">
          <Badge color="secondary" renderAsDot />
          <Text className="ms-2 font-medium text-gray-600">ON HOLD</Text>
        </div>
      );
    default:
      return (
        <div className="flex items-center">
          <Badge renderAsDot className="bg-gray-400" />
          <Text className="ms-2 font-medium text-gray-600">UNKNOWN</Text>
        </div>
      );
  }
}

// Real-time status component that listens for changes
function RealTimeStatus({ order }: { order: Order }) {
  const [currentStatus, setCurrentStatus] = useState(order.status);
  const [lastUpdated, setLastUpdated] = useState(order.statusUpdatedAt || order.updatedAt);

  useEffect(() => {
    const handleOrderUpdate = (orders: Order[]) => {
      const updatedOrder = orders.find(o => o.id === order.id);
      if (updatedOrder && (updatedOrder.status !== currentStatus || 
          updatedOrder.updatedAt.getTime() !== lastUpdated.getTime())) {
        setCurrentStatus(updatedOrder.status);
        setLastUpdated(updatedOrder.statusUpdatedAt || updatedOrder.updatedAt);
      }
    };

    // Listen for order changes
    orderSync.onOrdersChange(handleOrderUpdate);

    // Cleanup listener
    return () => {
      orderSync.removeListener(handleOrderUpdate);
    };
  }, [order.id, currentStatus, lastUpdated]);

  return (
    <div className="flex flex-col">
      {getStatusBadge(currentStatus)}
      <Text className="mt-1 text-xs text-gray-500">
        Updated: <FormatDate date={lastUpdated} format="MMM DD, HH:mm" />
      </Text>
    </div>
  );
}

export const getColumns = ({
  data,
  checkedItems,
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
    title: <HeaderCell title="Order ID" />,
    dataIndex: 'orderNumber',
    key: 'orderNumber',
    width: 200,
    render: (orderNumber: string) => (
      <Text className="font-medium text-blue-600">#{orderNumber}</Text>
    ),
  },
  {
    title: <HeaderCell title="Customer" />,
    dataIndex: 'customer',
    key: 'customer',
    width: 250,
    render: (customer: any) => (
      <AvatarCard
        src={customer?.avatar ?? ''}
        name={customer?.name ?? 'Guest Customer'}
        description={customer?.email ?? customer?.phone ?? 'N/A'}
      />
    ),
  },
  {
    title: <HeaderCell title="Items" />,
    dataIndex: 'items',
    key: 'items',
    width: 100,
    render: (items: any[]) => (
      <Text className="text-center">{items?.length || 0}</Text>
    ),
  },
  {
    title: <HeaderCell title="Order Value" />,
    dataIndex: 'totalAmount',
    key: 'totalAmount',
    width: 150,
    render: (amount: number) => (
      <Text className="font-semibold">${amount?.toFixed(2)}</Text>
    ),
  },
  {
    title: <HeaderCell title="Order Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 200,
    render: (status: string, row: any) => (
      <RealTimeStatus order={row} />
    ),
  },
  {
    title: <HeaderCell title="Payment" />,
    dataIndex: 'paymentStatus',
    key: 'paymentStatus',
    width: 150,
    render: (paymentStatus: string, row: any) => {
      if (row.paymentMethod === 'cod') {
        return (
          <div className="flex items-center">
            <Badge color="secondary" renderAsDot />
            <Text className="ms-2 font-medium text-gray-600">COD</Text>
          </div>
        );
      }
      
      switch (paymentStatus?.toLowerCase()) {
        case 'paid':
          return (
            <div className="flex items-center">
              <Badge color="success" renderAsDot />
              <Text className="ms-2 font-medium text-green-dark">PAID</Text>
            </div>
          );
        case 'pending':
          return (
            <div className="flex items-center">
              <Badge color="warning" renderAsDot />
              <Text className="ms-2 font-medium text-orange-dark">PENDING</Text>
            </div>
          );
        case 'failed':
          return (
            <div className="flex items-center">
              <Badge color="danger" renderAsDot />
              <Text className="ms-2 font-medium text-red-dark">FAILED</Text>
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
    },
  },
  {
    title: <HeaderCell title="Fulfillment" />,
    dataIndex: 'fulfillmentStatus',
    key: 'fulfillmentStatus',
    width: 150,
    render: (fulfillmentStatus: string) => {
      switch (fulfillmentStatus?.toLowerCase()) {
        case 'fulfilled':
          return (
            <div className="flex items-center">
              <Badge color="success" renderAsDot />
              <Text className="ms-2 font-medium text-green-dark">FULFILLED</Text>
            </div>
          );
        case 'unfulfilled':
          return (
            <div className="flex items-center">
              <Badge color="warning" renderAsDot />
              <Text className="ms-2 font-medium text-orange-dark">UNFULFILLED</Text>
            </div>
          );
        case 'partially_fulfilled':
          return (
            <div className="flex items-center">
              <Badge color="info" renderAsDot />
              <Text className="ms-2 font-medium text-blue-dark">PARTIAL</Text>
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
    },
  },
  {
    title: <HeaderCell title="Order Date" />,
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 180,
    render: (value: Date) => <FormatDate date={value} format="MMM DD, YYYY HH:mm" />,
  },
  {
    title: <HeaderCell title="Actions" className="opacity-0" />,
    dataIndex: 'action',
    key: 'action',
    width: 140,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-end gap-2 pe-4">
        <Tooltip
          size="sm"
          content={() => 'View Order Details'}
          placement="top"
          color="invert"
        >
          <Link href={`/orders/${row?.id}`}>
            <ActionIcon size="sm" variant="outline" aria-label={'View Order'}>
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        
        <Tooltip
          size="sm"
          content={() => 'Track Order'}
          placement="top"
          color="invert"
        >
          <Link href={`/orders/track/${row?.orderNumber}`}>
            <ActionIcon size="sm" variant="outline" aria-label={'Track Order'}>
              <PiMagnifyingGlassBold className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
      </div>
    ),
  },
];