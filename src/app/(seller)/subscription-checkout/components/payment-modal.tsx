'use client';

import { Title, Text } from '@/components/ui/text';
import Spinner from '@/components/ui/spinner';

function PaymentMethod() {
  return (
    <div className="p-10">
      <Title
        as="h1"
        className="text-center text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl"
      >
        Please Wait
      </Title>
      <Text className="mb-3 mt-6 text-center text-sm leading-loose text-gray-500 lg:text-base lg:leading-loose">
        Your Payment is in progress. Do not close your browser
      </Text>
      <div className="flex items-center justify-center">
        <Spinner className="h-20 w-20" />
      </div>
    </div>
  );
}

const SubscriptionLoader = () => {
  return <PaymentMethod />;
};
export default SubscriptionLoader;
