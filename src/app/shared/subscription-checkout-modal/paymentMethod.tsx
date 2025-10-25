'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Title, Text } from '@/components/ui/text';
import Spinner from '@/components/ui/spinner';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { useCreateCustomerPaymentMethodMutation } from '@/services/subscriptions';
import toast from 'react-hot-toast';

function PaymentMethod() {
  const { closeModal } = useModal();
  const [isProcessing, setIsProcessing] = useState(false);
  const [createPaymentLoader, setCreatePaymentLoader] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [paymentError, setPaymentError] = useState('');
  // handler for API cal
  const [createCustomerPaymentMethod] = useCreateCustomerPaymentMethodMutation(
    {}
  );

  const stripe: any = useStripe();
  const elements = useElements();

  // handler to create Payment Method after getting token
  const createCustomer = async (token?: any) => {
    setCreatePaymentLoader(true);
    // API call
    try {
      const payload = { paymentMethodToken: token };
      const res: any = await createCustomerPaymentMethod(payload)?.unwrap();
      toast.success(res?.message);
      setIsProcessing(false);
      setCreatePaymentLoader(false);
      closeModal();
    } catch (error: any) {
      setPaymentStatus(error?.data?.message);
      setCreatePaymentLoader(false);
      setIsProcessing(false);
      toast.error(error?.data?.message);
    }
  };

  // submit handler
  const handleSubmit = async (event: any) => {
    event.preventDefault();
    setIsProcessing(true);
    if (!stripe || !elements) {
      setIsProcessing(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    });
    if (error) {
      setPaymentStatus('Payment Method failed!');
      setPaymentError(error?.message);
      setIsProcessing(false);
    } else {
      setPaymentStatus('');
      setPaymentError('');
      createCustomer(paymentMethod?.id);
    }
  };

  return (
    <div className="p-10">
      <Title
        as="h1"
        className="text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl"
      >
        {createPaymentLoader
          ? 'Creating Payment Method'
          : 'Enter your Card Details'}
      </Title>
      <Text className="mb-3 mt-6 text-sm leading-loose text-gray-500 lg:text-base lg:leading-loose">
        {createPaymentLoader
          ? 'Please wait your Payment method is inProgress'
          : 'Please enter your information in the form below. Your details are secure with us.'}
      </Text>
      <form onSubmit={handleSubmit} id="payment-form">
        {!createPaymentLoader && (
          <CardElement className="border px-2 py-4" id="card-element" />
        )}
        {!isProcessing && !createPaymentLoader && (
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
          >
            Submit
          </button>
        )}
        {(isProcessing || createPaymentLoader) && (
          <div>
            <Spinner className="mt-8 h-12 " />
          </div>
        )}
        {paymentError && <div className="pt-2 text-[red]">{paymentError}</div>}
        {!isProcessing && paymentStatus && (
          <div className="pt-1">Status: {paymentStatus}</div>
        )}
      </form>
    </div>
  );
}

const PaymentGateway = () => {
  const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE_KEY}`);
  return (
    <Elements stripe={stripePromise}>
      <PaymentMethod />
    </Elements>
  );
};
export default PaymentGateway;
