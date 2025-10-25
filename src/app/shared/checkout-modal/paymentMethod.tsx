'use client';

import { useState } from 'react';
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
import PaymentSuccessModal from '@/app/shared/checkout-modal/paymentSuccess';

function PaymentMethod({ loadingModalRecord }: any) {
  const { openModal } = useModal();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [paymentError, setPaymentError] = useState('');

  const [clientSecret, setClientSecret] = useState('');

  const stripe: any = useStripe();
  const elements = useElements();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const cardEl = elements?.getElement(CardElement);
    setIsProcessing(true);
    try {
      // const { client_secret: clientSecret } = loadingModalRecord.data;
      setClientSecret(loadingModalRecord?.data?.clientSecret);
      const client_secret = clientSecret
        ? clientSecret
        : loadingModalRecord?.data?.clientSecret;
      const response: any = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: cardEl!,
        },
      });

      if (!response?.paymentIntent) {
        setPaymentStatus('Payment failed!');
        setPaymentError(response?.error?.message);
      } else {
        setPaymentStatus(response.status);

        openModal({
          view: <PaymentSuccessModal paymentResponse={response} />,
          customSize: '600px',
        });
      }
    } catch (error: any) {
      setPaymentError(error?.message);
      setPaymentStatus('Payment failed!');
    }

    setIsProcessing(false);
  };
  return (
    <div className="p-10">
      <Title
        as="h1"
        className="text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl"
      >
        Enter your Card Details
      </Title>
      <Text className="mb-3 mt-6 text-sm leading-loose text-gray-500 lg:text-base lg:leading-loose">
        Please enter your information in the form below. Your details are secure
        with us.
      </Text>

      <form onSubmit={handleSubmit} id="payment-form">
        <CardElement className="border px-2 py-4" id="card-element" />
        {!isProcessing && (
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
        {isProcessing && (
          <div>
            <Spinner className="mt-8 h-12 " />
          </div>
        )}
        {paymentError && <div className="pt-2 text-[red]">{paymentError}</div>}
        {!isProcessing && paymentStatus && (
          <div className="pt-1 text-[red]">Status: {paymentStatus}</div>
        )}
      </form>
    </div>
  );
}

const PaymentGateway = ({ loadingModalRecord }: any) => {
  const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE_KEY}`);
  return (
    <Elements stripe={stripePromise}>
      <PaymentMethod loadingModalRecord={loadingModalRecord} />
    </Elements>
  );
};
export default PaymentGateway;
