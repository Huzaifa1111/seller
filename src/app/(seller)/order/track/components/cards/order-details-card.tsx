
'use client';

import { Title, Text } from '@/components/ui/text';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PiCheckCircleFill, PiClockFill } from 'react-icons/pi';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

interface TrackingEvent {
  status: string;
  date: string;
  description: string;
}

interface OrderDetails {
  id: string;
  orderNumber: string;
  status: string;
  customerName: string;
  customerEmail?: string;
  totalAmount: number;
  orderDate: string;
  paymentMethod: string;
  paymentStatus: string;
  items: OrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    state?: string;
    zipCode?: string;
    country: string;
  };
  tracking?: TrackingEvent[];
  currentStatus?: string; // Current status from admin
}

interface OrderDetailsCardProps {
  order: OrderDetails;
}

// New status flow
const orderStatusFlow = [
  { 
    key: 'order_received', 
    label: 'Order Received', 
    description: 'New orders awaiting processing.' 
  },
  { 
    key: 'order_in_process', 
    label: 'Order in Process', 
    description: 'Order is being prepared.' 
  },
  { 
    key: 'order_packed', 
    label: 'Order Packed', 
    description: 'Ready for alignment.' 
  },
  { 
    key: 'in_transit', 
    label: 'In Transit', 
    description: 'Order is on its way.' 
  },
  { 
    key: 'out_for_delivery', 
    label: 'Out for Delivery', 
    description: 'Arriving soon.' 
  },
  { 
    key: 'delivered', 
    label: 'Delivered', 
    description: 'Order successfully delivered.' 
  },
  { 
    key: 'returned', 
    label: 'Returned', 
    description: 'Order has been returned.' 
  }
];

const paymentStatusFlow = [
  { 
    key: 'payment_received', 
    label: 'Payment Received', 
    description: 'Customer payment confirmed.' 
  },
  { 
    key: 'payment_transferred', 
    label: 'Payment Transferred to Supplier', 
    description: 'Funds sent to the supplier.' 
  }
];

function getStatusBadge(status: string) {
  switch (status?.toLowerCase()) {
    case 'delivered':
      return <Badge color="success">Delivered</Badge>;
    case 'in_transit':
      return <Badge color="primary">In Transit</Badge>;
    case 'out_for_delivery':
      return <Badge color="secondary">Out for Delivery</Badge>;
    case 'order_received':
      return <Badge color="warning">Order Received</Badge>;
    case 'order_in_process':
      return <Badge color="warning">In Process</Badge>;
    case 'order_packed':
      return <Badge color="warning">Packed</Badge>;
    case 'returned':
      return <Badge color="danger">Returned</Badge>;
    case 'payment_received':
      return <Badge color="success">Payment Received</Badge>;
    case 'payment_transferred':
      return <Badge color="success">Payment Transferred</Badge>;
    default:
      return <Badge color="secondary">{status}</Badge>;
  }
}

// Function to determine which statuses are completed
const getCompletedStatuses = (currentStatus: string, statusFlow: any[]) => {
  const currentIndex = statusFlow.findIndex(status => status.key === currentStatus);
  return statusFlow.map((status, index) => ({
    ...status,
    completed: index <= currentIndex,
    current: index === currentIndex
  }));
};

function StatusTracker({ statusFlow, currentStatus, title }: { 
  statusFlow: any[]; 
  currentStatus: string;
  title: string;
}) {
  const statuses = getCompletedStatuses(currentStatus, statusFlow);

  return (
    <div className="rounded-lg border border-gray-200 p-6">
      <Title as="h3" className="mb-6 text-lg font-semibold">
        {title}
      </Title>
      <div className="space-y-4">
        {statuses.map((status, index) => (
          <div key={status.key} className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                status.completed 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {status.completed ? (
                  <PiCheckCircleFill className="h-5 w-5" />
                ) : (
                  <PiClockFill className="h-5 w-5" />
                )}
              </div>
              {index < statuses.length - 1 && (
                <div className={`h-12 w-0.5 ${
                  status.completed ? 'bg-green-500' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
            <div className="flex-1 pb-6 last:pb-0">
              <div className="flex items-center justify-between">
                <Text className={`font-medium ${
                  status.completed ? 'text-green-600' : 'text-gray-600'
                }`}>
                  {status.label}
                </Text>
                {status.current && (
                  <Badge color="primary" className="text-xs">
                    Current
                  </Badge>
                )}
              </div>
              <Text className="text-sm text-gray-500 mt-1">
                {status.description}
              </Text>
              {status.completed && status.current && (
                <Text className="text-xs text-green-600 mt-1 font-medium">
                  ✓ This step is currently in progress
                </Text>
              )}
              {status.completed && !status.current && (
                <Text className="text-xs text-gray-500 mt-1">
                  ✓ Completed
                </Text>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OrderDetailsCard({ order }: OrderDetailsCardProps) {
  // Default current status if not provided
  const currentOrderStatus = order.currentStatus || 'order_received';
  const currentPaymentStatus = order.paymentStatus === 'paid' ? 'payment_transferred' : 'payment_received';

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Order Information & Status */}
      <div className="space-y-6">
        <div className="rounded-lg border border-gray-200 p-6">
          <Title as="h3" className="mb-4 text-lg font-semibold">
            Order Information
          </Title>
          <div className="space-y-3">
            <div className="flex justify-between">
              <Text className="font-medium">Order Number:</Text>
              <Text className="font-mono">{order.orderNumber}</Text>
            </div>
            <div className="flex justify-between">
              <Text className="font-medium">Order Date:</Text>
              <Text>{new Date(order.orderDate).toLocaleDateString()}</Text>
            </div>
            <div className="flex justify-between">
              <Text className="font-medium">Current Status:</Text>
              {getStatusBadge(currentOrderStatus)}
            </div>
            <div className="flex justify-between">
              <Text className="font-medium">Payment Method:</Text>
              <Text className="capitalize">{order.paymentMethod.replace('_', ' ')}</Text>
            </div>
            <div className="flex justify-between">
              <Text className="font-medium">Total Amount:</Text>
              <Text className="font-semibold">${order.totalAmount.toFixed(2)}</Text>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="rounded-lg border border-gray-200 p-6">
          <Title as="h3" className="mb-4 text-lg font-semibold">
            Customer Information
          </Title>
          <div className="space-y-2">
            <Text className="font-medium">{order.customerName}</Text>
            {order.customerEmail && (
              <Text className="text-gray-600">{order.customerEmail}</Text>
            )}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="rounded-lg border border-gray-200 p-6">
          <Title as="h3" className="mb-4 text-lg font-semibold">
            Shipping Address
          </Title>
          <div className="space-y-1">
            <Text>{order.shippingAddress.street}</Text>
            <Text>
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
            </Text>
            <Text>{order.shippingAddress.country}</Text>
          </div>
        </div>
      </div>

      {/* Status Tracking & Order Items */}
      <div className="space-y-6">
        {/* Order Status Tracker */}
        <StatusTracker 
          statusFlow={orderStatusFlow}
          currentStatus={currentOrderStatus}
          title="Order Status"
        />

        {/* Payment Status Tracker */}
        <StatusTracker 
          statusFlow={paymentStatusFlow}
          currentStatus={currentPaymentStatus}
          title="Payment Status"
        />

        {/* Order Items */}
        <div className="rounded-lg border border-gray-200 p-6">
          <Title as="h3" className="mb-4 text-lg font-semibold">
            Order Items
          </Title>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-center space-x-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-md bg-gray-100 flex items-center justify-center">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <Text className="text-xs text-gray-500">Image</Text>
                    )}
                  </div>
                  <div>
                    <Text className="font-medium">{item.name}</Text>
                    <Text className="text-sm text-gray-600">Qty: {item.quantity}</Text>
                  </div>
                </div>
                <Text className="font-medium">${(item.price * item.quantity).toFixed(2)}</Text>
              </div>
            ))}
            <div className="flex justify-between border-t border-gray-200 pt-4">
              <Text className="font-semibold">Total</Text>
              <Text className="font-semibold">${order.totalAmount.toFixed(2)}</Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
