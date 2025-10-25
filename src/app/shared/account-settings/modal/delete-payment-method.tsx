'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Title, Text } from '@/components/ui/text';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { useDeletePaymentMethodMutation } from '@/services/subscriptions';
import Spinner from '@/components/ui/spinner';

function PaymentMethod({ paymentMethodId }: any) {
  // useCancelSubscriptionMutation
  const { closeModal } = useModal();
  const [loader, setLoader] = useState(false);
  // handler for API cal
  const [deletePaymentMethod] = useDeletePaymentMethodMutation({});
  const handleSubmit = async () => {
    setLoader(true);
    try {
      const res: any = await deletePaymentMethod({
        paymentMethodId: paymentMethodId,
      })?.unwrap();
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
          ? 'Please Wait'
          : 'Are you sure you want to delete your payment method'}
      </Title>
      {loader ? (
        <div>
          <Spinner className="mt-8 h-12 " />
        </div>
      ) : (
        <React.Fragment>
          <div className="mt-5 flex justify-between">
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
              Confirm
            </button>
          </div>
        </React.Fragment>
      )}
    </div>
  );
}

const PaymentGateway = ({ paymentMethodId }: any) => {
  return <PaymentMethod paymentMethodId={paymentMethodId} />;
};
export default PaymentGateway;
