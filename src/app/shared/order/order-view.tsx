'use client';

import { PiCheckBold } from 'react-icons/pi';
import OrderViewProducts from './order-view-products';
import { Title, Text } from '@/components/ui/text';
import { toCurrency } from '@/utils/to-currency';
import { formatDate } from '@/utils/format-date';
import cn from '@/utils/class-names';
import { Badge } from 'rizzui';
import AvatarCard from '@/components/ui/avatar-card';
import UpdateOrderStatus from './update-order-status';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { sellerRoutes } from '@/config/routes';
import Image from 'next/image';
import { Loader } from '@/components/ui/loader';
import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { useDownloadInvoiceMutation } from '@/services/order';

const orderStatus = [
  { id: 1, label: 'Order Pending' },
  { id: 2, label: 'Order Processing' },
  { id: 3, label: 'Order Completed' },
  { id: 4, label: 'Order Cancelled' },
  { id: 5, label: 'Order refunded' },
];

const deliveryStatus = [
  { id: 1, label: 'Not Assigned' },
  { id: 2, label: 'Rider Assigned' },
  { id: 3, label: 'On Delivery' },
  { id: 4, label: 'Delivered' },
];

const orderStatusCount: any = {
  pending: 1,
  processing: 2,
  completed: 3,
  cancelled: 4,
  refunded: 5,
};

const deliveryStatusCount: any = {
  '-': 1,
  rider_assigned: 2,
  on_delivery: 3,
  delivered: 4,
};

// get status badge
function getStatusBadge(status: string) {
  switch (status?.toString()) {
    case 'pending':
      return (
        <Badge color="warning" variant="flat">
          Pending
        </Badge>
      );
    case 'processing':
      return (
        <Badge color="secondary" variant="flat">
          Processing
        </Badge>
      );
    case 'completed':
      return (
        <Badge color="success" variant="flat">
          Completed
        </Badge>
      );
    case 'cancelled':
      return (
        <Badge color="danger" variant="flat">
          Cancelled
        </Badge>
      );
    case 'refunded':
      return (
        <Badge color="warning" variant="flat">
          Refunded
        </Badge>
      );
    default:
      return (
        <Badge renderAsDot className="bg-gray-400">
          N/A
        </Badge>
      );
  }
}

function WidgetCard({
  title,
  className,
  children,
  childrenWrapperClass,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
  childrenWrapperClass?: string;
}) {
  return (
    <div className={className}>
      <Title
        as="h3"
        className="mb-3.5 text-base font-semibold @5xl:mb-5 4xl:text-lg"
      >
        {title}
      </Title>
      <div
        className={cn(
          'rounded-lg border border-gray-200 px-5 @sm:px-7 @5xl:rounded-xl',
          childrenWrapperClass
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default function OrderView({ orderData }: any) {
  const { push } = useRouter();

  const currentOrderStatus = orderStatusCount[orderData?.status];
  const currentDeliveryStatus = deliveryStatusCount[orderData?.deliveryStatus];
  const [loader, setLoader] = useState(false);

  const transitions = [
    {
      id: 1,
      paymentMethod: {
        name: orderData?.paymentMethod,
      },
      price: orderData?.totalAmount,
    },
  ];

  const [downloadInvoice, result] = useDownloadInvoiceMutation();

  // downlaodInvoiceHandler
  const downlaodInvoiceHandler = async () => {
    try {
      let payload: any = {
        orderNumber: orderData?.orderNumber,
        sellerId: orderData?.seller?._id,
      };
      const res: any = await downloadInvoice(payload);
      toast.success(res?.data?.message);
      window.open(res?.data?.data?.url, '_blank');
    } catch (error: any) {
      toast.error(error?.data?.message ?? 'something went wrong!!!');
    }
  };

  return (
    <>
      <div className="flex flex-grow flex-col px-4 pb-6 @container md:px-5 lg:px-6 lg:pb-8 3xl:px-8  3xl:pt-4 4xl:px-10">
        <div className="flex flex-wrap justify-between border-b border-t border-gray-300 py-4 font-medium text-gray-700">
          <div>
            <span className="my-2 border-r border-gray-200 px-5 py-0.5 first:ps-0 last:border-r-0">
              Order Number: <strong>{orderData?.orderNumber}</strong>
            </span>
            <span className="my-2 border-r border-gray-200 px-5 py-0.5 first:ps-0 last:border-r-0">
              {formatDate(orderData?.createdAt, 'MMMM D, YYYY')} at{' '}
              {formatDate(orderData?.createdAt, 'h:mm A')}
            </span>
            <span className="my-2 border-r border-gray-200 px-5 py-0.5 first:ps-0 last:border-r-0">
              {orderData?.products?.length ?? '0'} Items
            </span>
            <span className="my-2 border-r border-gray-200 px-5 py-0.5 first:ps-0 last:border-r-0">
              Total {orderData?.totalCustomerAmount ?? '0'}
              {` ${orderData?.currency?.toUpperCase()}`}
            </span>
            <span className="my-2 px-2.5 py-1">
              {getStatusBadge(orderData?.status)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {/* <UpdateOrderStatus orderId={orderData?._id} sellerId={orderData?.seller?._id} /> */}
            {orderData?.paymentMethod !== 'cod' &&
              (!orderData?.payment || orderData?.payment?.status !== 'paid') &&
              orderData?.status === 'pending' && (
                <Button
                  className="w-full @xl:w-auto dark:bg-gray-200 dark:text-white dark:active:enabled:bg-gray-300"
                  onClick={() => {
                    setLoader(true);
                    push(sellerRoutes?.checkout + '/' + orderData._id);
                  }}
                  disabled={loader}
                >
                  {!loader ? 'Pay Order Amount' : <Loader color={'primary'} />}
                </Button>
              )}

            {orderData?.payment?.status == 'paid' && (
              <div>
                {' '}
                Order Payment:{' '}
                <span className="font-semibold">
                  {' '}
                  {orderData?.payment.status.toUpperCase()}
                </span>{' '}
              </div>
            )}
          </div>
        </div>
        <div className="items-start pt-10 @5xl:grid @5xl:grid-cols-12 @5xl:gap-7 @6xl:grid-cols-10 @7xl:gap-10">
          <div className="space-y-7 @5xl:col-span-8 @5xl:space-y-10 @6xl:col-span-7">
            <div className="pb-5">
              <OrderViewProducts products={orderData?.products} />
              <div className="border-t border-gray-200 pt-7 @5xl:mt-3">
                <div className="ms-auto max-w-lg space-y-6">
                <div className="flex justify-between font-medium">
                    Subtotal <span>{toCurrency(orderData?.totalProductsAmount)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    Shipping Charges <span>{toCurrency(orderData?.totalShippingCostAmount)}</span>
                  </div>

                  <div className="flex justify-between font-medium">
                    Order Amount <span>{toCurrency(orderData?.totalOrderAmount)}</span>
                  </div>

                  <div className="flex justify-between font-medium">
                  Commission Earned <span>{toCurrency(orderData?.totalCommission)}</span>
                  </div>

                  <div className="flex justify-between font-medium">
                    Discount <span>{toCurrency(orderData?.discount)}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-5 text-base font-semibold">
                    Total Customer Amount <span>{toCurrency(orderData?.totalCustomerAmount)}</span>
                  </div>
                </div>
              </div>
            </div>

            

            <div className="">
              <Title
                as="h3"
                className="mb-3.5  text-base font-semibold @5xl:mb-5 @7xl:text-lg"
              >
                Payment Method
              </Title>

              <div className="space-y-4">
                {transitions?.map((item) => (
                  <div
                    key={item.paymentMethod.name}
                    className="flex items-center justify-between rounded-lg border border-gray-100 px-5 py-5 font-medium shadow-sm transition-shadow @5xl:px-7"
                  >
                    <div className="flex w-1/3 items-center">
                      {item?.paymentMethod?.name === 'cod' ? (
                        <Image
                          src="/cash-on-delivery.png"
                          alt={item?.paymentMethod?.name}
                          width={50}
                          height={50}
                        />
                      ) : (
                        <Image
                          src="/smartphone.png"
                          alt={item?.paymentMethod?.name}
                          width={50}
                          height={50}
                        />
                      )}
                      <div className="flex flex-col ps-4">
                        <Text as="span" className="font-lexend text-gray-700">
                          Payment
                        </Text>
                        <span className="pt-1 text-[13px] font-normal text-gray-500">
                          Via{' '}
                          <span className="uppercase">
                            {item?.paymentMethod?.name}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="w-1/3 text-end">
                      {orderData?.orderNumber}
                    </div>
                  </div>
                ))}
              </div>
            </div>

           

            {
              // {orderData?.payment && (
              <div className="">
                <div className="mb-3.5 @5xl:mb-5">
                  <Title
                    as="h3"
                    className="text-base font-semibold @7xl:text-lg"
                  >
                    Payment History:
                  </Title>
                </div>
                <div className="align-center flex justify-between rounded-xl border border-gray-200 px-5 py-6 align-middle  ">
                  <span>
                    Order Payment Status:
                    <Title as="h4" className="text-base">
                      <span className="font-semibold">
                        {' '}
                        {orderData?.payment?.status
                          ? orderData?.payment?.status.toUpperCase()
                          : 'UNPAID'}
                      </span>
                    </Title>
                  </span>

                  <span>
                    Payment Id:
                    <Title as="h4" className="text-base">
                      <span className="font-semibold">
                        {' '}
                        {orderData?.payment?.paymentIntentId
                          ? orderData?.payment?.paymentIntentId
                          : '-'}
                      </span>
                    </Title>
                  </span>

                  <span>
                    {' '}
                    Invoice:
                    <Title as="h4" className="text-base">
                      <span
                        className="cursor-pointer font-semibold"
                        onClick={() => downlaodInvoiceHandler()}
                      >
                        {/* <a
                          href={
                            orderData?.payment?.transactionObject?.receipt_url
                          }
                          target="_blank"
                        > */}{' '}
                        Download {/* </a> */}
                      </span>
                    </Title>{' '}
                  </span>
                </div>
              </div>
            }
          </div>
          <div className="space-y-7 pt-8 @container @5xl:col-span-4 @5xl:space-y-10 @5xl:pt-0 @6xl:col-span-3">
            <WidgetCard
              title="Order Status"
              childrenWrapperClass="py-5 @5xl:py-8 flex"
            >
              <div className="ms-2 w-full space-y-7 border-s-2 border-gray-100">
                {orderStatus.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      "relative ps-6 text-sm font-medium before:absolute before:-start-[9px] before:top-px before:h-5 before:w-5 before:-translate-x-px before:rounded-full before:bg-gray-100 before:content-[''] after:absolute after:-start-px after:top-5  after:h-10 after:w-0.5  after:content-[''] last:after:hidden",
                      currentOrderStatus > item.id
                        ? 'before:bg-primary after:bg-primary'
                        : 'after:hidden',
                      currentOrderStatus === item.id && 'before:bg-primary'
                    )}
                  >
                    {currentOrderStatus >= item.id ? (
                      <span className="absolute -start-1.5 top-1 text-white">
                        <PiCheckBold className="h-auto w-3" />
                      </span>
                    ) : null}

                    {item.label}
                  </div>
                ))}
              </div>
            </WidgetCard>

            <WidgetCard
              title="Delivery Status"
              childrenWrapperClass="py-5 @5xl:py-8 flex"
            >
              <div className="ms-2 w-full space-y-7 border-s-2 border-gray-100">
                {deliveryStatus?.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      "relative ps-6 text-sm font-medium before:absolute before:-start-[9px] before:top-px before:h-5 before:w-5 before:-translate-x-px before:rounded-full before:bg-gray-100 before:content-[''] after:absolute after:-start-px after:top-5  after:h-10 after:w-0.5  after:content-[''] last:after:hidden",
                      currentDeliveryStatus > item.id
                        ? 'before:bg-primary after:bg-primary'
                        : 'after:hidden',
                      currentDeliveryStatus === item.id && 'before:bg-primary'
                    )}
                  >
                    {currentDeliveryStatus >= item.id ? (
                      <span className="absolute -start-1.5 top-1 text-white">
                        <PiCheckBold className="h-auto w-3" />
                      </span>
                    ) : null}
                    {item.label}
                  </div>
                ))}
              </div>
            </WidgetCard>

            <WidgetCard
              title="Customer Info"
              childrenWrapperClass="@5xl:py-6 py-5"
            >
              <div className="">
                <AvatarCard
                  src={orderData?.customer?.consigneeProfileImage ?? ''}
                  name={orderData?.customer?.consigneeName ?? 'N/A'}
                  description={
                    <>
                      <Text as="p" className="mb-2 break-all last:mb-0">
                        {orderData?.customer?.consigneeEmail || 'N/A'}
                      </Text>
                      <Text as="p" className="mb-2 last:mb-0">
                        {`(${orderData?.customer?.consigneePhoneCode})-${orderData?.customer?.consigneeMobile}` ||
                          'N/A'}
                      </Text>
                    </>
                  }
                />
              </div>

              <Title
                as="h3"
                className="mb-2.5 mt-5 text-base font-semibold @7xl:text-lg"
              >
                Address:{' '}
                {orderData?.customerAddress?.[0]?.consigneeContactPerson}
              </Title>
              <Text as="p" className="mb-2 leading-loose last:mb-0">
                {orderData?.customerAddress?.[0]?.consigneeAddress},{' '}
                {orderData?.customerAddress?.[0]?.consigneeCity},{' '}
                {orderData?.customerAddress?.[0]?.consigneeState}
              </Text>
            </WidgetCard>

            <WidgetCard
              title="Seller Info"
              childrenWrapperClass="@5xl:py-6 py-5"
            >

              <div className="">
                <AvatarCard
                  src={ ''}
                  name={orderData?.seller?.firstName + " " +orderData?.seller?.lastName ?? 'N/A'}
                  description={
                    <>
                      <Text as="p" className="mb-2 break-all last:mb-0">
                        {orderData?.seller?.country?.name || 'N/A'}
                      </Text>
                      <Text as="p" className="mb-2 last:mb-0">
                        {`Store Name: ${orderData?.seller?.store?.name}` ||
                          'N/A'}
                      </Text>
                    </>
                  }
                />
              </div>


             
            </WidgetCard>
          </div>
        </div>
      </div>
    </>
  );
}
