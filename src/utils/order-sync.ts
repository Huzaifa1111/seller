export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  fulfillmentStatus: string;
  paymentMethod: string;
  totalAmount: number;
  customer: any;
  items: any[];
  createdAt: Date;
  updatedAt: Date;
  statusUpdatedAt?: Date;
  sellerId?: string;
}

export interface OrderStatusHistory {
  status: string;
  updatedAt: string;
  order: number;
}

export interface DeliveryStatusHistory {
  status: string;
  updatedAt: string;
  order: number;
}

export interface SyncedOrder {
  id: string;
  orderNumber: string;
  status: string;
  deliveryStatus: string;
  orderStatusHistory: OrderStatusHistory[];
  deliveryStatusHistory: DeliveryStatusHistory[];
  createdAt: string;
  updatedAt: string;
  isSynced: boolean;
  sellerInfo: any;
  customerInfo: any;
  totalItems: number;
  paymentMethod: string;
  totalOrderAmount: string;
  totalCustomerAmount: string;
  currency: string;
}

class OrderSync {
  private storageKey = 'synced_orders';
  private changeListeners: ((orders: Order[]) => void)[] = [];

  // Get all orders from localStorage
  getOrders(): Order[] {
    if (typeof window === 'undefined') return [];
    const ordersJson = localStorage.getItem(this.storageKey);
    if (!ordersJson) return [];
    
    try {
      const syncedOrders = JSON.parse(ordersJson) as SyncedOrder[];
      // Convert SyncedOrder to Order format for columns compatibility
      return syncedOrders.map(syncedOrder => ({
        id: syncedOrder.id,
        orderNumber: syncedOrder.orderNumber,
        status: syncedOrder.status,
        paymentStatus: this.getPaymentStatus(syncedOrder),
        fulfillmentStatus: this.getFulfillmentStatus(syncedOrder),
        paymentMethod: syncedOrder.paymentMethod,
        totalAmount: this.parseAmount(syncedOrder.totalCustomerAmount),
        customer: this.mapCustomerInfo(syncedOrder.customerInfo),
        items: Array(syncedOrder.totalItems).fill({}), // Mock items array
        createdAt: new Date(syncedOrder.createdAt),
        updatedAt: new Date(syncedOrder.updatedAt),
        statusUpdatedAt: new Date(syncedOrder.updatedAt)
      }));
    } catch (error) {
      console.error('Error parsing orders:', error);
      return [];
    }
  }

  // Save orders to localStorage
  saveOrders(orders: Order[]): void {
    if (typeof window === 'undefined') return;
    
    // Convert Order to SyncedOrder format
    const syncedOrders: SyncedOrder[] = orders.map(order => ({
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      deliveryStatus: order.fulfillmentStatus,
      orderStatusHistory: [{
        status: order.status,
        updatedAt: order.updatedAt.toISOString(),
        order: 1
      }],
      deliveryStatusHistory: [{
        status: order.fulfillmentStatus,
        updatedAt: order.updatedAt.toISOString(),
        order: 1
      }],
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      isSynced: true,
      sellerInfo: { firstName: 'Seller', lastName: 'Account' },
      customerInfo: order.customer,
      totalItems: order.items?.length || 1,
      paymentMethod: order.paymentMethod,
      totalOrderAmount: `$${order.totalAmount.toFixed(2)}`,
      totalCustomerAmount: `$${order.totalAmount.toFixed(2)}`,
      currency: 'USD'
    }));
    
    localStorage.setItem(this.storageKey, JSON.stringify(syncedOrders));
    this.notifyListeners(orders);
  }

  // Update order status
  updateOrderStatus(orderId: string, status: string, updatedBy: 'admin' | 'seller'): void {
    const orders = this.getOrders();
    const orderIndex = orders.findIndex(order => order.id === orderId);
    
    if (orderIndex !== -1) {
      orders[orderIndex] = {
        ...orders[orderIndex],
        status,
        statusUpdatedAt: new Date(),
        updatedAt: new Date()
      };
      
      this.saveOrders(orders);
      console.log(`Order ${orderId} status updated to ${status} by ${updatedBy}`);
    }
  }

  // Add new order
  addOrder(order: Order): void {
    const orders = this.getOrders();
    const existingOrderIndex = orders.findIndex(o => o.id === order.id);
    
    if (existingOrderIndex !== -1) {
      // Update existing order
      orders[existingOrderIndex] = {
        ...orders[existingOrderIndex],
        ...order,
        updatedAt: new Date()
      };
    } else {
      // Add new order
      orders.push({
        ...order,
        createdAt: new Date(),
        updatedAt: new Date(),
        statusUpdatedAt: new Date()
      });
    }
    
    this.saveOrders(orders);
  }

  // Get orders by seller ID
  getOrdersBySeller(sellerId: string): Order[] {
    const orders = this.getOrders();
    return orders.filter(order => order.sellerId === sellerId);
  }

  // Listen for changes
  onOrdersChange(callback: (orders: Order[]) => void): void {
    this.changeListeners.push(callback);
  }

  // Remove listener
  removeListener(callback: (orders: Order[]) => void): void {
    this.changeListeners = this.changeListeners.filter(listener => listener !== callback);
  }

  // Notify all listeners
  private notifyListeners(orders: Order[]): void {
    this.changeListeners.forEach(listener => {
      try {
        listener(orders);
      } catch (error) {
        console.error('Error in order change listener:', error);
      }
    });
  }

  // Initialize storage listener for cross-tab communication
  initialize(): void {
    if (typeof window === 'undefined') return;

    // Listen for storage events (changes from other tabs)
    window.addEventListener('storage', (event) => {
      if (event.key === this.storageKey && event.newValue) {
        try {
          const orders = this.getOrders(); // Re-fetch to get converted orders
          this.notifyListeners(orders);
        } catch (error) {
          console.error('Error parsing orders from storage event:', error);
        }
      }
    });
  }

  // Helper methods for conversion
  private getPaymentStatus(syncedOrder: SyncedOrder): string {
    if (syncedOrder.paymentMethod === 'cod') return 'cod';
    // Add logic to determine payment status based on your business rules
    return 'paid'; // or 'pending', 'failed'
  }

  private getFulfillmentStatus(syncedOrder: SyncedOrder): string {
    // Map delivery status to fulfillment status
    switch (syncedOrder.deliveryStatus?.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return 'fulfilled';
      case 'shipped':
      case 'out_for_delivery':
        return 'partially_fulfilled';
      default:
        return 'unfulfilled';
    }
  }

  private parseAmount(amountString: string): number {
    const numericValue = amountString.replace(/[^0-9.-]+/g, '');
    return parseFloat(numericValue) || 0;
  }

  private mapCustomerInfo(customerInfo: any): any {
    return {
      name: customerInfo?.consigneeName || customerInfo?.name || 'Guest Customer',
      email: customerInfo?.email || 'N/A',
      phone: customerInfo?.phone || 'N/A',
      avatar: customerInfo?.avatar || ''
    };
  }
}

export const orderSync = new OrderSync();

// Initialize the sync system
if (typeof window !== 'undefined') {
  orderSync.initialize();
}

// Export the existing functions for backward compatibility
// Export the existing functions for backward compatibility
export const syncOrdersToLocalStorage = (orders: any[]) => {
  const convertedOrders: Order[] = orders.map(order => {
    // Safely parse the total amount
    let totalAmount = order.totalAmount;
    
    if (!totalAmount && order.totalCustomerAmount) {
      // Handle string amounts like "$100.00" or "100 USD"
      const amountString = String(order.totalCustomerAmount);
      const numericValue = amountString.replace(/[^0-9.-]+/g, '');
      totalAmount = parseFloat(numericValue) || 0;
    }
    
    // Fallback if no amount is found
    if (!totalAmount) {
      totalAmount = 0;
    }

    return {
      id: order.id || order._id || `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      orderNumber: order.orderNumber,
      status: order.status || 'pending',
      paymentStatus: order.paymentMethod === 'cod' ? 'cod' : 'pending',
      fulfillmentStatus: 'unfulfilled',
      paymentMethod: order.paymentMethod || 'credit_card',
      totalAmount: totalAmount,
      customer: order.sellerCustomer || order.customerInfo || { name: 'Guest Customer' },
      items: Array(order.totalItems || 1).fill({}),
      createdAt: new Date(order.createdAt || order.created || new Date()),
      updatedAt: new Date(),
      statusUpdatedAt: new Date()
    };
  });

  convertedOrders.forEach(order => orderSync.addOrder(order));
  return convertedOrders;
};

export const getSyncedOrders = (): Order[] => {
  return orderSync.getOrders();
};

export const updateOrderStatus = (orderNumber: string, status: string, deliveryStatus: string) => {
  const orders = orderSync.getOrders();
  const order = orders.find(o => o.orderNumber === orderNumber);
  if (order) {
    orderSync.updateOrderStatus(order.id, status, 'admin');
  }
  return order;
};

export const getOrderByNumber = (orderNumber: string): Order | null => {
  const orders = orderSync.getOrders();
  return orders.find(order => order.orderNumber === orderNumber) || null;
};

export const clearSyncedOrders = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('synced_orders');
};

export const debugLocalStorage = () => {
  if (typeof window === 'undefined') return;
  
  const orders = localStorage.getItem('synced_orders');
  console.log('🔍 DEBUG localStorage:');
  console.log('🔍 - Key exists:', !!orders);
  console.log('🔍 - Raw data:', orders);
  
  if (orders) {
    try {
      const parsed = JSON.parse(orders) as SyncedOrder[];
      console.log('🔍 - Parsed data length:', parsed.length);
      console.log('🔍 - Order numbers:', parsed.map((order: SyncedOrder) => order.orderNumber));
    } catch (error) {
      console.log('🔍 - Parse error:', error);
    }
  }
};