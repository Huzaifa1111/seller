'use client';

import { useParams } from 'next/navigation';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { PiCopySimple, PiMoped } from 'react-icons/pi';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

export function TrackingSummary({ data, dateAndTimeHandler }: any) {
  const params: any = useParams();
  const [isCopied, setCopied] = useState(false);
  const [_, copyToClipboard] = useCopyToClipboard();

  function handleCopyToClipboard(value: string) {
    copyToClipboard(value);
    toast.success(<b>{`Copied '${value}' to clipboard`}</b>);

    setCopied(() => true);
    setTimeout(() => {
      setCopied(() => false);
    }, 2000);
  }

  const latestUpdateTextHandler = (key: string, delieveryStatus?: string) => {
    switch (key) {
      case 'pending':
        return `<p>Your order is waiting processing at our facility. The order created at <span class="font-semibold text-gray-700">${dateAndTimeHandler(
          data?.data?.createdAt,
          'time'
        )}</span> on ${dateAndTimeHandler(
          data?.data?.createdAt,
          'date'
        )}. Currently No rider is assigned yet.</p>`;
      case 'processing':
        if (delieveryStatus === '-') {
          return `<p>Your order is processing and will be assigned to delivery soon. The order created at ${dateAndTimeHandler(
            data?.data?.createdAt,
            'date'
          )} on ${dateAndTimeHandler(
            data?.data?.createdAt,
            'date'
          )}. Currently No rider is assigned yet.</p>`;
        }
        if (delieveryStatus === 'on_delivery') {
          return `<p>Your order is assigned to delivery and can be reached to your address very soon. The order created at ${dateAndTimeHandler(
            data?.data?.createdAt,
            'time'
          )} on ${dateAndTimeHandler(
            data?.data?.createdAt,
            'date'
          )}. And Last Updated on: ${dateAndTimeHandler(
            data?.data?.updatedAt,
            'date'
          )}</p>`;
        }
      case 'completed':
        return `<p>Great!, Your order is completed and delivered Successfully. The order was created at ${dateAndTimeHandler(
          data?.data?.createdAt,
          'time'
        )} on ${dateAndTimeHandler(
          data?.data?.createdAt,
          'date'
        )}.  Last Updated At: ${dateAndTimeHandler(
          data?.data?.updatedAt,
          'date'
        )}</p>`;
      case 'cancelled':
        return `<p>Sorry, Your order was cancelled at ${dateAndTimeHandler(
          data?.data?.createdAt,
          'time'
        )} am on ${dateAndTimeHandler(
          data?.data?.createdAt,
          'date'
        )}. Order Marked as Cancelled</p>`;
      case 'refunded':
        return `<p>Sorry, you have requested order refunded and the request is updated at: ${dateAndTimeHandler(
          data?.data?.createdAt,
          'date'
        )}. Order Marked as Refunded</p>`;
      default:
        return `<p>Your order is waiting processing at our facility. The order created at <span class="font-semibold text-gray-700">11:09 am</span> on ${dateAndTimeHandler(
          data?.data?.createdAt,
          'date'
        )}. Currently No rider is assigned yet.</p>`;
    }
  };

  const delieveryStatushandler = (status: string) => {
    switch (status) {
      case 'on_delivery':
        return 'On Delivery';
      case 'rider_assigned':
        return 'Rider Assigned';
      case 'delivered':
        return 'Delivered';
      default:
        return 'Not Assigned';
    }
  };

  return (
    <>
      <Text className="mb-2 text-gray-700">Tracking Number:</Text>
      <Title
        as="h2"
        className="mb-3 text-2xl font-bold text-gray-700 3xl:text-3xl"
      >
        {data?.data?.orderNumber || '-'}
      </Title>
      <div className="mb-7 flex items-center gap-x-5">
        <Button
          variant="text"
          onClick={() => handleCopyToClipboard(params.id as string)}
          className="inline-flex h-auto w-auto items-center gap-1 px-0 py-0 font-normal"
        >
          <PiCopySimple className="h-5 w-5" />
          <Text as="span" className="text-gray-700">
            {isCopied ? 'Copied' : 'Copy'}
          </Text>
        </Button>
        <Text className="inline-flex items-center gap-1">
          <PiMoped className="h-5 w-5" />
          <Text as="span" className="text-gray-700">
            {delieveryStatushandler(data?.data?.deliveryStatus)}
          </Text>
        </Text>
      </div>
      {data && (
        <div className="max-w-[505px] rounded-lg border border-l-4 border-primary bg-primary-lighter/10 p-7">
          <Title as="h3" className="mb-3 text-xl font-semibold text-gray-900">
            Latest Update
          </Title>
          <Text className="mb-2 text-gray-500 md:text-base md:leading-relaxed">
            <div
              dangerouslySetInnerHTML={{
                __html: latestUpdateTextHandler(data?.data?.status),
              }}
            ></div>
          </Text>
        </div>
      )}
      {!data && (
        <div className="max-w-[505px] rounded-lg border border-l-4 border-primary bg-primary-lighter/10 p-7">
          <Title as="h3" className="mb-3 text-xl font-semibold text-gray-900">
            No Order Found With This Order Number
          </Title>
          <Text className="mb-2 text-gray-500 md:text-base md:leading-relaxed">
            You have entered an invalid order number to track the details. make
            sure you use the correct order number to see the details
          </Text>
        </div>
      )}
    </>
  );
}
