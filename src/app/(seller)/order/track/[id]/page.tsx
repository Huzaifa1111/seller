'use client';

import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import { PiCheckCircle } from 'react-icons/pi';
import Timeline from './timeline';
import { useMemo, useEffect, useState } from 'react'; // ADD useState
import { LoaderIcon } from 'react-hot-toast';
import { sellerRoutes } from '@/config/routes';
import { TrackingSummary } from '../components/tracking-summary';
import PageHeader from '@/app/shared/page-header';
import { useGetOrderTracksQuery } from '@/services/order';
import { ShipmentSubscription } from '../components/shippment-subscription';
import OrderDetailsCard from '.././components/cards/order-details-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getOrderByNumber } from '@/utils/order-sync';

// date: 'May 02, 2023',
const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
// time: '11:30 am',
const dateAndTimeHandler = (value: any, key?: string) => {
  let date = new Date(value);
  if (key === 'date') {
    return (
      months[date?.getMonth()] +
      ' ' +
      date?.getDate() +
      ', ' +
      date?.getFullYear()
    );
  } else {
    return date?.getHours() + ':' + date?.getMinutes();
  }
};

function TrackingOverview({
  className,
  data,
}: {
  className?: string;
  data?: any;
}) {
  // order status history
  const timelineStatusData = useMemo(() => {
    let allOrderStatuses: any = [];
    // combining 2 arrays
    const allData = data?.data?.orderStatusHistory
      ? [...data?.data?.orderStatusHistory]
      : [];
    // sorting and creating same map pattern to show data
    allData
      ?.sort((a: any, b: any) => a.order - b.order)
      ?.map((item: any) => {
        allOrderStatuses?.push({
          title: item?.status,
          text: '',
          hightlightedText: '',
          date: dateAndTimeHandler(item.updatedAt, 'date'),
          time: dateAndTimeHandler(item.updatedAt, 'time'),
          icon: <PiCheckCircle className="h-6 w-6 text-green" />,
          status: item?.status,
        });
      });
    return allOrderStatuses;
  }, [data]);

  // order status history
  const riderStatusData = useMemo(() => {
    let allOrderStatuses: any = [];
    // combining 2 arrays
    const allData = data?.data?.deliveryStatusHistory
      ? [...data?.data?.deliveryStatusHistory]
      : [];
    // sorting and creating same map pattern to show data
    // object.indexOf("completed)
    allData
      ?.sort((a: any, b: any) => a.order - b.order)
      ?.map((item: any, index: any) => {
        allOrderStatuses?.push({
          title: item?.status === '-' ? 'Not Assigned' : item?.status,
          text: '',
          hightlightedText: '',
          date: dateAndTimeHandler(item.updatedAt, 'date'),
          time: dateAndTimeHandler(item.updatedAt, 'time'),
          icon: <PiCheckCircle className="h-6 w-6 text-green" />,
          status: item?.status === '-' ? 'Not Assigned' : item?.status,
        });
      });
    return allOrderStatuses;
  }, [data]);

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-10 lg:grid-cols-2 xl:gap-20',
        className
      )}
    >
      {!data && (
        <div>
          <TrackingSummary
            data={data}
            dateAndTimeHandler={dateAndTimeHandler}
          />
          <ShipmentSubscription className="mt-10" />
        </div>
      )}

      {data && (
        <div>
          <TrackingSummary
            data={data}
            dateAndTimeHandler={dateAndTimeHandler}
          />
          <ShipmentSubscription className="mt-10" />
        </div>
      )}

      <div>
        {timelineStatusData.length > 0 && (
          <div>
            <Title as="h3">Order Status History</Title>
            <div className="my-6">
              <Timeline
                data={timelineStatusData}
                showmoreButton={true}
                order="desc"
              />
            </div>{' '}
          </div>
        )}

        {riderStatusData.length > 0 && (
          <div>
            <Title as="h3">Rider Status History</Title>
            <div className="my-6">
              <Timeline
                data={riderStatusData}
                showmoreButton={true}
                order="desc"
              />
            </div>{' '}
          </div>
        )}
      </div>
    </div>
  );
}

// Dummy order data for testing
// Updated dummy order data with status
const dummyOrder = {
  id: '1',
  orderNumber: 'TRACK-001',
  status: 'completed',
  currentStatus: 'in_transit', // This will come from admin
  customerName: 'John Doe',
  customerEmail: 'john@example.com',
  totalAmount: 299.99,
  orderDate: '2024-01-15',
  paymentMethod: 'credit_card',
  paymentStatus: 'paid', // This controls payment status tracker
  items: [
    { 
      id: '1', 
      name: 'Wireless Headphones', 
      quantity: 2, 
      price: 99.99,
      image: '/placeholder-headphones.jpg'
    },
    { 
      id: '2', 
      name: 'Phone Case', 
      quantity: 1, 
      price: 100.00,
      image: '/placeholder-case.jpg'
    }
  ],
  shippingAddress: {
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA'
  }
};

// TODO: Need added Order date default value

const pageHeader = {
  title: 'Track Order',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Dashboard',
    },
    {
      href: sellerRoutes.orders,
      name: 'Orders',
    },
    {
      name: 'Track Details',
    },
  ],
};

export default function TrackOrderPage({ params }: any) {
  const trackingNumber = params?.id as string;
  
  // Check if this is our demo order or we have synced data
  const isDemoOrder = trackingNumber.toUpperCase() === 'TRACK-001';
  
  // Use state to track synced order for real-time updates
  const [syncedOrder, setSyncedOrder] = useState<any>(null);
  const [refreshCounter, setRefreshCounter] = useState(0);

  // Real-time updates for synced orders
  useEffect(() => {
    const loadSyncedOrder = () => {
      const order = getOrderByNumber(trackingNumber.toUpperCase());
      console.log('🔄 Seller Track: Loading synced order:', order?.orderNumber, 'Status:', order?.status);
      setSyncedOrder(order);
    };

    // Load immediately
    loadSyncedOrder();

    // Listen for storage changes (when admin updates status)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'synced_orders') {
        console.log('🔔 Seller Track: Storage changed! Reloading order...');
        setTimeout(loadSyncedOrder, 100);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Poll every 2 seconds for changes
    const interval = setInterval(loadSyncedOrder, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [trackingNumber]);

  // API call to get records - skip if it's a demo order or we have synced data
  const {
    data,
    isLoading: isOrderLoading,
    isError: isOrderError,
  } = useGetOrderTracksQuery({
    page: `?orderNumber=${trackingNumber}`,
  }, {
    skip: isDemoOrder || !!syncedOrder, // Skip API call for demo orders or synced orders
  });

  // Show order if found in localStorage or it's our demo order
  if (isDemoOrder || syncedOrder) {
    // Use synced data if available, otherwise use demo data
    const orderData = syncedOrder || {
      id: '1',
      orderNumber: 'TRACK-001',
      status: 'pending',
      deliveryStatus: '-',
      orderStatusHistory: [{
        status: 'pending',
        updatedAt: new Date().toISOString(),
        order: 1
      }],
      deliveryStatusHistory: [{
        status: '-',
        updatedAt: new Date().toISOString(),
        order: 1
      }]
    };

    // For synced orders, use the direct properties from SyncedOrder interface
    // For demo orders, use the nested structure expected by the TrackingOverview component
    const enhancedDummyOrder = {
      ...dummyOrder,
      status: orderData.status,
      deliveryStatus: orderData.deliveryStatus,
      data: syncedOrder ? {
        // For synced orders from localStorage
        orderStatusHistory: orderData.orderStatusHistory,
        deliveryStatusHistory: orderData.deliveryStatusHistory,
        status: orderData.status,
        deliveryStatus: orderData.deliveryStatus
      } : {
        // For demo orders (original structure)
        ...dummyOrder,
        orderStatusHistory: orderData.orderStatusHistory,
        deliveryStatusHistory: orderData.deliveryStatusHistory,
        status: orderData.status,
        deliveryStatus: orderData.deliveryStatus
      }
    };
    
    return (
      <>
        <PageHeader
          title={pageHeader.title}
          breadcrumb={[
            ...pageHeader.breadcrumb.slice(0, -1),
            {
              name: `Track #${trackingNumber}`,
            },
          ]}
        />
        
        {/* Real-time status indicator */}
        <div className="mb-4 rounded-lg bg-green-50 p-3 mx-6">
          <div className="text-green-700 text-sm">
            🔄 Real-time status updates from admin dashboard
          </div>
          <div className="text-green-600 text-xs mt-1">
            Current Status: <strong>{orderData.status}</strong> | 
            Delivery: <strong>{orderData.deliveryStatus === '-' ? 'Not Assigned' : orderData.deliveryStatus}</strong>
          </div>
          <button 
            onClick={() => {
              const updatedOrder = getOrderByNumber(trackingNumber.toUpperCase());
              setSyncedOrder(updatedOrder);
              console.log('🔄 Manual refresh:', updatedOrder);
            }}
            className="text-blue-600 text-xs underline mt-1"
          >
            Refresh Status
          </button>
        </div>

        <div className="p-6">
          <OrderDetailsCard order={enhancedDummyOrder} />
          
          {syncedOrder && (
            <div className="mt-4 rounded-lg bg-blue-50 p-3">
              <Text className="text-blue-700 text-sm">
                ✅ Connected to admin dashboard - Status updates in real-time
              </Text>
            </div>
          )}
          {isDemoOrder && !syncedOrder && (
            <div className="mt-4 rounded-lg bg-yellow-50 p-3">
              <Text className="text-yellow-700 text-sm">
                💡 This is a demo order. Real orders will sync automatically from your orders page.
              </Text>
            </div>
          )}
        </div>
      </>
    );
  }

  // Show error if no data found and not loading
  if (!isOrderLoading && (!data || !data.data)) {
    return (
      <>
        <PageHeader
          title={pageHeader.title}
          breadcrumb={[
            ...pageHeader.breadcrumb.slice(0, -1),
            {
              name: `Track #${trackingNumber}`,
            },
          ]}
        />
        <div className="flex flex-col items-center justify-center p-12">
          <div className="text-center max-w-md">
            <div className="mx-auto mb-4 h-16 w-16 text-red-500">
              <svg fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <Title as="h3" className="mb-2 text-lg font-semibold">
              No Order Found With This Order Number
            </Title>
            <Text className="text-gray-600 mb-6">
              You have entered an invalid order number to track the details. Make sure you use the correct order number to see the details.
            </Text>
            <div className="mb-6">
              <Text className="mb-2 text-sm font-medium text-gray-700">Demo Order Number:</Text>
              <Text className="text-blue-600 font-mono text-lg">TRACK-001</Text>
            </div>
            <Link href={sellerRoutes.orders}>
              <Button>
                Go Back To Orders
              </Button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title={pageHeader.title}
        breadcrumb={[
          ...pageHeader.breadcrumb.slice(0, -1),
          {
            name: `Track #${trackingNumber}`,
          },
        ]}
      />
      {isOrderLoading ? (
        <div className="flex h-screen items-center justify-center">
          <LoaderIcon className="mt-[-15%] !h-[60px] !w-[60px] text-black" />
        </div>
      ) : (
        <TrackingOverview data={data} />
      )}
    </>
  );
}