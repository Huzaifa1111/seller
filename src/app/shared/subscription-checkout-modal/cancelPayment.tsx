'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Title, Text } from '@/components/ui/text';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { useCancelSubscriptionMutation } from '@/services/subscriptions';
import Spinner from '@/components/ui/spinner';

function PaymentMethod({ payload, setLastIndexId, setHistoryData }: any) {
  // useCancelSubscriptionMutation
  const { closeModal } = useModal();
  const [loader, setLoader] = useState(false);
  // handler for API cal
  const [cancelSubscription] = useCancelSubscriptionMutation({});
  const handleSubmit = async () => {
    setLoader(true);
    setLastIndexId('');
    try {
      const res: any = await cancelSubscription(payload)?.unwrap();
      setHistoryData([]);
      toast.success(res?.message);
      setLoader(false);
      closeModal();
    } catch (error: any) {
      setLoader(false);
      toast.error(error?.data?.message);
    }
  };
  return (
    <div className="p-10">
      <Title
        as="h1"
        className="text-center text-[22px] font-bold leading-normal text-gray-1000 lg:text-2xl"
      >
        {loader
          ? 'Please Wait to Cancel Your Subscription'
          : 'Are you sure you want to cancel the payment ?'}
      </Title>
      {loader ? (
        <div>
          <Spinner className="mt-8 h-12 " />
        </div>
      ) : (
        <React.Fragment>
          <Text className="mb-3 mt-6 text-center text-sm text-gray-500 lg:text-base">
            If you cancel the subscription you will not be able to access the
            premium products
          </Text>
          <div className="flex justify-between">
            <button
              type="submit"
              style={{
                marginTop: '16px',
                height: '31px',
                backgroundColor: '#eee',
                color: '#000',
                display: 'flex',
                fontWeight: 600,
                fontSize: '18px',
                padding: '24px',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                width: '100%',
              }}
              className="mx-1"
              onClick={() => closeModal()}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                marginTop: '16px',
                height: '31px',
                backgroundColor: '#000',
                color: '#fff',
                display: 'flex',
                fontWeight: 600,
                fontSize: '18px',
                padding: '24px',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                width: '100%',
              }}
              className="mx-1"
              onClick={() => handleSubmit()}
            >
              Submit
            </button>
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

const PaymentGateway = ({ payload, setLastIndexId, setHistoryData }: any) => {
  return (
    <PaymentMethod
      payload={payload}
      setLastIndexId={setLastIndexId}
      setHistoryData={setHistoryData}
    />
  );
};
export default PaymentGateway;
