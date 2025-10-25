'use client';

import { useMemo, useState, useEffect } from 'react';
import { getColumns } from './columns';
import ControlledTable from '@/components/controlled-table';
import { useColumn } from '@/hooks/use-column';
import { useTable } from '@/hooks/use-table';
import { handleOrderDataFormate, handleResetParams } from './filter-methods';
import FilterDrawerView from '../header/drawer-view';
import { useGetOrdersQuery } from '@/services/order';
import { syncOrdersToLocalStorage, getSyncedOrders } from '@/utils/order-sync'; // ADD getSyncedOrders

export default function OrdersTable() {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filters, setFilters] = useState<any>({});
  const [localOrders, setLocalOrders] = useState<any[]>([]); // ADD THIS STATE

  const handleSearch = (value: string) => {
    setQueryParams((prev) => ({ ...prev, searchKeyword: value }));
    setSearchKeyword(value);
  };

  const [queryParams, setQueryParams] = useState({
    searchKeyword,
    limit: pageSize,
    page,
  });

  const { data, isLoading, error }: any = useGetOrdersQuery(queryParams);
  
  // Create demo order that matches your data structure
  const demoOrder = useMemo(() => {
    return {
      _id: 'demo-001',
      orderNumber: 'TRACK-001',
      createdAt: new Date('2024-01-15'),
      paymentMethod: 'credit_card',
      sellerInfo: {
        firstName: 'Demo',
        lastName: 'Seller',
        profileAvatar: '',
        store: {
          name: 'Demo Store',
          link: '#'
        }
      },
      customerInfo: {
        consigneeName: 'John Doe',
        profileAvatar: '',
        consigneeCountry: {
          name: 'john@example.com'
        }
      },
      totalItems: 3,
      totalOrderAmount: 299.99,
      totalCustomerAmount: 299.99,
      currency: 'USD',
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
  }, []);

  // SYNC ORDERS TO LOCALSTORAGE - FIXED VERSION
  useEffect(() => {
    console.log('🔔 Seller: Starting order sync...');
    
    const ordersToSync = [];
    
    // Always include demo order
    ordersToSync.push(demoOrder);
    console.log('✅ Seller: Added demo order:', demoOrder.orderNumber);
    
    // Add API orders if available
    if (data?.data?.data && data.data.data.length > 0) {
      console.log('✅ Seller: Adding API orders:', data.data.data.length);
      ordersToSync.push(...data.data.data);
    } else {
      console.log('ℹ️ Seller: No API orders found');
    }
    
    // Sync all orders to localStorage
    if (ordersToSync.length > 0) {
      console.log('🔄 Seller: Syncing', ordersToSync.length, 'orders to localStorage...');
      
      // Use the sync function
      const syncedOrders = syncOrdersToLocalStorage(ordersToSync);
      
      if (syncedOrders && syncedOrders.length > 0) {
        console.log('✅ Seller: Successfully synced', syncedOrders.length, 'orders to localStorage');
      } else {
        console.log('❌ Seller: No orders were synced');
      }
    }
  }, [data, demoOrder]);

  // REAL-TIME UPDATES FOR SELLER ORDERS TABLE - ADD THIS EFFECT
  useEffect(() => {
    const loadSyncedOrders = () => {
      const orders = getSyncedOrders();
      console.log('🔄 Seller Table: Loading synced orders from localStorage:', orders.length);
      console.log('🔄 Seller Table: Order statuses:', orders.map((order: any) => ({
        orderNumber: order.orderNumber,
        status: order.status,
        deliveryStatus: order.deliveryStatus
      })));
      setLocalOrders(orders);
    };

    // Load immediately
    loadSyncedOrders();

    // Listen for storage changes (when admin updates status)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'synced_orders') {
        console.log('🔔 Seller Table: Storage changed! Reloading orders...');
        setTimeout(loadSyncedOrders, 100);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Poll every 2 seconds for changes
    const interval = setInterval(loadSyncedOrders, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  // Combine API orders with synced orders from localStorage - UPDATED
  const ordersData = useMemo(() => {
    const apiOrders = data?.data?.data?.map?.((order: any) => handleOrderDataFormate(order)) || [];
    
    // Format local storage orders to match the table structure
    const syncedOrders = localOrders.map((order: any) => {
      const formattedOrder = handleOrderDataFormate({
        _id: order.id,
        orderNumber: order.orderNumber,
        createdAt: order.createdAt,
        status: order.status,
        deliveryStatus: order.deliveryStatus,
        orderStatusHistory: order.orderStatusHistory,
        deliveryStatusHistory: order.deliveryStatusHistory,
        sellerInfo: order.sellerInfo || {
          firstName: 'Synced',
          lastName: 'Order',
          profileAvatar: '',
          store: { name: 'Synced Store', link: '#' }
        },
        customerInfo: order.customerInfo || {
          consigneeName: 'Synced Customer',
          profileAvatar: '',
          consigneeCountry: { name: 'N/A' }
        },
        totalItems: order.totalItems || 1,
        paymentMethod: order.paymentMethod || 'credit_card',
        totalOrderAmount: order.totalOrderAmount || 0,
        totalCustomerAmount: order.totalCustomerAmount || 0,
        currency: order.currency || 'USD'
      });
      
      return {
        ...formattedOrder,
        isSynced: true
      };
    });

    console.log('🔔 Seller Table: Combined orders - API:', apiOrders.length, 'Synced:', syncedOrders.length);
    
    return [...syncedOrders, ...apiOrders]; // Put synced orders first
  }, [data, localOrders]);

  const handleApplyFilter = () => {
    setQueryParams((prev) => ({
      ...prev,
      ...filters,
    }));
  };

  const handleResetFilter = () => {
    setFilters({});
    setQueryParams((prev: any) => ({ ...handleResetParams(prev) }));
  };

  const {
    selectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    setSelectedRowKeys,
  } = useTable(ordersData, pageSize);

  const columns = useMemo(
    () =>
      getColumns({
        data: ordersData,
        checkedItems: selectedRowKeys,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedRowKeys, handleRowSelect, handleSelectAll, ordersData]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <div>
      {/* DEBUG COMPONENT - TEMPORARY */}
      <div className="mb-4 p-4 border-2 border-red-500 rounded-lg">
        <div className="text-red-600 font-bold">DEBUG MODE</div>
        <button 
          onClick={() => {
            console.log('=== MANUAL SYNC TRIGGER ===');
            const demoOrder = {
              _id: 'demo-001',
              orderNumber: 'TRACK-001',
              createdAt: new Date(),
              status: 'pending',
              sellerInfo: { firstName: 'Demo', lastName: 'Seller' },
              customerInfo: { consigneeName: 'John Doe' },
              totalItems: 3,
              paymentMethod: 'credit_card',
              totalOrderAmount: 299.99,
              currency: 'USD'
            };
            
            const synced = syncOrdersToLocalStorage([demoOrder]);
            console.log('Manual sync result:', synced);
            
            // Check localStorage directly
            const stored = localStorage.getItem('synced_orders');
            console.log('LocalStorage check:', stored);
          }}
          className="bg-red-500 text-white px-3 py-1 rounded text-sm mr-2"
        >
          Manual Sync Test
        </button>
        
        <button 
          onClick={() => {
            const stored = localStorage.getItem('synced_orders');
            console.log('Current localStorage:', stored);
            const orders = getSyncedOrders();
            console.log('Current synced orders:', orders);
          }}
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2"
        >
          Check Storage
        </button>

        <button 
          onClick={() => {
            const orders = getSyncedOrders();
            setLocalOrders(orders);
            console.log('Manual refresh - Orders:', orders);
          }}
          className="bg-green-500 text-white px-3 py-1 rounded text-sm"
        >
          Refresh Table
        </button>
      </div>

      {/* Sync status indicator */}
      <div className="mb-4 rounded-lg bg-blue-50 p-3">
        <div className="text-blue-700 text-sm">
          🔄 Orders are automatically synced to admin dashboard
        </div>
        <div className="text-blue-600 text-xs mt-1">
          Demo order: <strong>TRACK-001</strong> - Real-time status updates from admin
        </div>
        {localOrders.length > 0 && (
          <div className="text-green-600 text-xs mt-1">
            ✅ {localOrders.length} order(s) with real-time status tracking
          </div>
        )}
        {error && (
          <div className="text-orange-600 text-xs mt-1">
            ⚠️ API Error: {error.code} - But demo order will still sync
          </div>
        )}
      </div>

      <ControlledTable
        variant="modern"
        isLoading={isLoading}
        showLoadingText={true}
        data={ordersData}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: data?.data?.totalCount ? data.data.totalCount + localOrders.length : ordersData.length,
          current: page,
          onChange: (page: number) => {
            setPage(page);
            setQueryParams({ ...queryParams, page: page });
          },
        }}
        filterElement={
          <FilterDrawerView
            selectedOption={filters}
            setSelectedOption={setFilters}
          />
        }
        filterOptions={{
          handleApplyFilter,
          handleResetFilter,
          searchTerm: searchKeyword,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event?.target?.value);
          },
          hasSearched: !!searchKeyword?.length,
          columns,
          checkedColumns,
          setCheckedColumns,
        }}
        className="overflow-hidden rounded-md border border-gray-200 text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </div>
  );
}