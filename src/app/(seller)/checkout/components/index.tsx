'use client';

import { useState } from 'react';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import PaymentMethod from './payment-method';
import OrderSummery from './order-summery';
import cn from '@/utils/class-names';
import {
  CreateOrderInput,
  orderFormSchema,
} from '@/utils/validators/create-checkout.schema';
import BillingForm from './billing-form';
import { useGetCountriesListQuery } from '@/services/common';
import { useModal } from '@/app/shared/modal-views/use-modal';
import PaymentLoader from '@/app/shared/checkout-modal/paymentMethod';
import { useAddOrderCheckoutMutation } from '@/services/checkout';

// main order form component for create and update order
export default function CheckoutPageWrapper({
  className,
  orderDetails,
  userProfileDetail,
}: {
  className?: string;
  orderDetails?: any;
  userProfileDetail?: any;
}) {
  const { openModal } = useModal();
  const [addOrderCheckout, result] = useAddOrderCheckoutMutation();
  const [loader, setLoader] = useState(false);
  // API for all countries
  const {
    data: countriesList = [],
    isLoading: isCountriesListLoading,
    isError: isCountriesListError,
  } = useGetCountriesListQuery({});

  const name =
    userProfileDetail?.data?.firstName +
    ' ' +
    userProfileDetail?.data?.lastName;

  const methods = useForm({
    mode: 'onChange',
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      billingAddress: {
        customerName: name,
        country: userProfileDetail?.data?.country?.name,
        phoneNumber: userProfileDetail?.data?.mobile,
        state: '',
        city: '',
        zip: '',
        street: '',
      },
    },
  });

  const onSubmit: SubmitHandler<CreateOrderInput> = async (data) => {
    setLoader(true);
    const payload = {
      orderNumber: orderDetails?.data?.orderNumber,
      _id: orderDetails?.data?._id,
      state: data['billingAddress'].state,
      city: data['billingAddress'].city,
      address: data['billingAddress'].street,
    };

    try {
      const res = await addOrderCheckout(payload).unwrap();
      setLoader(false);
      openModal({
        view: <PaymentLoader loadingModalRecord={res} />,
        customSize: '600px',
      });
    } catch (error: any) {
      setLoader(false);
      toast?.error(error?.data?.message ?? 'Something went wrong!');
    }
  };
  return (
    <div>
      {/* {modal === 'loading' && <PaymentLoader loadingModalRecord={loadingModalRecord} />} */}
      <FormProvider {...methods}>
        <form
          // @ts-ignore
          onSubmit={methods.handleSubmit(onSubmit)}
          className={cn(
            'isomorphic-form isomorphic-form mx-auto flex w-full max-w-[1536px] flex-grow flex-col @container [&_label.block>span]:font-medium',
            className
          )}
        >
          <div className="items-start @5xl:grid @5xl:grid-cols-12 @5xl:gap-7 @6xl:grid-cols-10 @7xl:gap-10">
            <div className="gap-4 border-gray-200 @container @5xl:col-span-8 @5xl:border-e @5xl:pb-12 @5xl:pe-7 @6xl:col-span-7 @7xl:pe-12">
              <div className="flex flex-col gap-4 @xs:gap-7 @5xl:gap-9">
                <BillingForm
                  type="billingAddress"
                  title="Billing Info"
                  countriesList={countriesList}
                  data={userProfileDetail}
                  userData={undefined} />
                <PaymentMethod />
              </div>
            </div>
            <OrderSummery orderDetails={orderDetails} loader={loader} />
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
