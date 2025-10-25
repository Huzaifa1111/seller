export const handleOrderDataFormate = (order: any) => ({
  id: order?._id,
  orderNumber: order?.orderNumber,
  created: order?.createdAt,
  orderFile: order?.orderFile,
  paymentMethod: order?.paymentMethod,
  sellerInfo: {
    name:
      `${order?.sellerInfo?.firstName} ${order?.sellerInfo?.lastName}` ?? '',
    avatar: order?.sellerInfo?.profileAvatar,
    storeName: order?.sellerInfo?.store?.name,
    storeLink: order?.sellerInfo?.store?.link,
  },
  sellerCustomer: {
    name: order?.customerInfo?.consigneeName ?? '',
    avatar: order?.customerInfo?.profileAvatar,
    description: order?.customerInfo?.consigneeCountry?.name,
  },
  totalItems: order?.totalItems,
  stock: order?.stock,
  totalOrderAmount: `${order?.totalOrderAmount} ${order?.currency?.toUpperCase()}`,
  totalCustomerAmount: `${order?.totalCustomerAmount} ${order?.currency?.toUpperCase()}`,
  status: order?.status,
  payment: order?.payment,
});

export const handleResetParams = (filterParams: any) => {
  let param = { ...filterParams };
  delete param?.minPrice;
  delete param?.maxPrice;
  delete param?.startData;
  delete param?.endData;
  delete param?.type;
  delete param?.status;
  return param;
};
