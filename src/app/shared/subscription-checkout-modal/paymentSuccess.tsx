'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';

// images and icons
import NotFoundImg from '@public/checked.png';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { sellerRoutes } from '@/config/routes';

export default function NotFoundPage({ paymentResponse }: any) {
  const { closeModal } = useModal();
  const { push } = useRouter();
  return (
    <div className="flex flex-col  items-center px-6 py-10 xl:px-10">
      <div className="mx-auto text-center">
        <Image
          src={NotFoundImg}
          alt="not found"
          className="mx-auto mb-8 h-20 w-20"
        />
        <div>
          <Title
            as="h1"
            className="text-[22px] font-bold leading-normal !text-[#33ba7c] lg:text-3xl"
          >
            Payment Successfull
          </Title>
        </div>
      </div>
      <div className="flex w-full flex-col items-center px-5">
        <div className="flex w-full items-center justify-between pb-2 pt-10">
          <Title
            as="h6"
            className="!text-[14px] font-medium leading-normal text-gray-600"
          >
            Payment Type
          </Title>
          <Text className="text-[14px] leading-loose text-gray-500 lg:leading-loose">
            Card
          </Text>
        </div>
        <div className="flex w-full items-center justify-between pb-2">
          <Title
            as="h6"
            className="!text-[14px] font-medium leading-normal text-gray-600"
          >
            Status
          </Title>
          <Text className="text-[14px] leading-loose text-gray-500 lg:leading-loose">
            Sucess
          </Text>
        </div>
        <div className="flex w-full items-center justify-between pb-2 pt-1">
          <Title
            as="h6"
            className="!text-[16px] font-semibold leading-normal text-gray-600"
          >
            Amount Paid
          </Title>
          <Text className="text-[14px] font-semibold leading-loose text-gray-500 lg:leading-loose">
            {parseFloat(paymentResponse?.paymentIntent?.amount || 0) / 100} AED
          </Text>
        </div>
        <div className="flex w-full items-center justify-between pb-2 pt-1">
          <Title
            as="h6"
            className="!text-[14px] font-medium leading-normal text-gray-600"
          >
            TransactionId
          </Title>
          <Text className="text-[14px] leading-loose text-gray-500 lg:leading-loose">
            {paymentResponse?.paymentIntent?.id}
          </Text>
        </div>
        {/* <Link to={sellerRoutes?.orders}> */}
        <Button
          color="primary"
          size="xl"
          className="mt-8 h-10 px-4 xl:px-6"
          onClick={() => {
            push(sellerRoutes?.orders);
            closeModal();
          }}
        >
          Back To Orders
        </Button>
        {/* </Link> */}
      </div>
    </div>
  );
}
