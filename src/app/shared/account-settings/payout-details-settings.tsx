'use client';

import { useState } from 'react';
import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { RadioGroup } from '@/components/ui/radio-group';
import { useModal } from '@/app/shared/modal-views/use-modal';
import HorizontalFormBlockWrapper from './horiozontal-block';
import AddCardPaymentMethod from '@/app/shared/subscription-checkout-modal/paymentMethod';
import DeletePaymentMethod from './modal/delete-payment-method';
import { PiSealCheckFill } from 'react-icons/pi';
import Spinner from '@/components/ui/spinner';
import Image from 'next/image';
import {
  PiCheckCircleFill,
  PiFire,
  PiLightning,
  PiPlusBold,
  PiStackSimple,
} from 'react-icons/pi';
import { useGetProfileDetailsQuery } from '@/services/user';
import { AdvancedRadio } from '@/components/ui/advanced-radio';
import AddBillingCardModalView from './modal/add-billing-card';
 
import { isEmpty } from 'lodash';
import TrashIcon from '@/components/icons/trash';
import { useGetCheckoutSubscriptionPlanQuery } from '@/services/subscriptions';
import { useGetPayoutDetailsQuery } from '@/services/wallet';
import AddPayoutDetailsModalBox from '../components/payout-details-add-modal/payoutDetailsAddModal';
import PayoutDetailsDeleteComponent from './modal/delete-payout-details-modal';

 
 
export default function PayoutDetailSettingsPage() {
  // API for profile
  const {
    data: userData,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProfileDetailsQuery({});

  // API for user subscriptions
  const { data: payoutDetailsData, isLoading: isDataLoading } =
    useGetPayoutDetailsQuery({});

  return (
    <>
      <ProfileHeader
        profileAvatar={userData?.data?.profileAvatar}
        title={
          userData?.data?.firstName
            ? userData?.data?.firstName + ' ' + userData?.data?.lastName
            : userData?.data?.email
        }
        description="Add/Update Your Payout Details"
      />
      {isDataLoading ? (
        <div className="flex items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : (
        <div className="px-10">
          <HorizontalFormBlockWrapper
            title="Payout Details"
            description=""
            descriptionClassName="max-w-md"
            childrenWrapperClassName="@3xl:grid-cols-1 max-w-5xl w-full"
          >
            <PayoutDetailsComponent payoutDetailsData={payoutDetailsData} />
          </HorizontalFormBlockWrapper>
        </div>
      )}
    </>
  );
}

export function PayoutDetailsComponent({ payoutDetailsData }: any) {

   
  const { openModal } = useModal();

  // image handler
  const imageHandler = (name: string) => {
    switch (name) {
      case 'visa':
        return '/visa.png';
      case 'master':
        return '/mastercard.png';
      default:
        return '';
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        {!payoutDetailsData?.data.length ? (
          <div className="flex w-full justify-center rounded-xl border border-gray-300 px-2 py-10">
            <Title as="h6" className="mb-1">
              No Payout details are added
            </Title>
          </div>
        ) : (
            payoutDetailsData?.data?.map(
            (item: any, index: any) => (
              <AdvancedRadio
                key={`cards-${index}`}
                name="card_details"
                defaultChecked={item.isDefault}
                value={item._id}
                className="relative gap-3 rounded-xl border border-gray-300 p-5 text-sm hover:cursor-pointer hover:border-gray-900"
                inputClassName="[&:checked~span_div>.icon]:block [&:checked~span]:ring-1 [&:checked~span]:ring-offset-0 [&:checked~span]:ring-gray-900 [&:checked~span]:!border-gray-900"
              >
                <div className="relative">
                  <div className="flex w-fit items-center justify-start rounded-md border border-gray-100 px-2">
                    <Image
                      src={imageHandler('visa')}
                      alt={''}
                      height={40}
                      width={40}
                      className="object-contain"
                    />
                    <div className="absolute right-0 z-50 mr-[-13px] mt-[-35px]">
                      <Button
                        variant="text"
                        className={`mt-2 flex justify-end border-[#000] text-[#000]`}
                        onClick={() =>
                          openModal({
                            view: (
                              <PayoutDetailsDeleteComponent payoutDetailsId={item?._id} />
                            ),
                            customSize: '600px',
                          })
                        }
                      >
                        <TrashIcon className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  <div className="block pl-1 pt-2">
                    <Title as="h6" className="mb-1 text-sm font-medium">
                      {/* {cards.title} */}
                      <span className="capitalize">
                        IBAN: {' '} {item?.IBAN}
                      </span> 
                    </Title>

                    <Text as="p">
                      Bank Name:  {' '}
                      <span className="font-medium">
                        {item?.bankName}
                      </span>
                    </Text>

                    <Text as="p">
                      Account Holder Name: {' '}
                      <span className="font-medium">
                        {item?.accountHolderName}
                      </span>
                    </Text>

                    <Text as="p">
                      Account No:  {' '}
                      <span className="font-medium">
                        {item?.accountNumber ?? 'N/A'}
                      </span>
                    </Text>


                    <Title as="h6" className="mb-1 text-sm font-medium">
                      {/* {cards.title} */}
                      <span className="capitalize">
                        Default Payout Method: {' '} {item?.isDefault ? "Yes" :  'No'}
                      </span> 
                    </Title>


                  </div>
                </div>
                <div>
                  {item?.isDefault  ?  (
                    <PiCheckCircleFill className="icon ms-auto h-6 w-6 flex-shrink-0 text-gray-900" />
                  ) : (
                    <div className="relative ms-auto flex h-5 w-5 items-center justify-center rounded-full border border-gray-300"></div>
                  )}
                </div>
              </AdvancedRadio>
            )
          )
        )}
      </div>
      <div>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
          onClick={() =>
            openModal({
              view: <AddPayoutDetailsModalBox />,
              customSize: '800px',
            })
          }
        >
          <PiPlusBold className="me-2 h-4 w-4" />
          <span>Add new details</span>
        </Button>
      </div>
    </div>
  );
}

export function ProfileHeader({
  title,
  description,
  profileAvatar,
  children,
}: React.PropsWithChildren<{
  title: string;
  description?: string;
  profileAvatar: string;
}>) {
  return (
    <div className="relative z-0   px-4 pt-28 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-r before:from-[#F8E1AF] before:to-[#F6CFCF] @3xl:pt-[190px] @3xl:before:h-[calc(100%-120px)] dark:before:from-[#bca981] dark:before:to-[#cbb4b4] md:-mx-5 md:px-5 lg:-mx-8 lg:px-8 xl:mx-6 xl:px-6 3xl:-mx-[33px] 3xl:px-[33px] 4xl:-mx-10 4xl:px-10">
      <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-wrap items-end justify-start gap-6   border-dashed border-gray-300 pb-10">
        <div className="relative -top-1/3 aspect-square w-[110px] overflow-hidden rounded-full border-[6px] border-white bg-gray-100 shadow-profilePic @2xl:w-[130px] @5xl:-top-2/3 @5xl:w-[150px] dark:border-gray-50 3xl:w-[200px]">
          {!isEmpty(profileAvatar) ? (
            <Image
              src={profileAvatar}
              alt="profile-pic"
              fill
              sizes="(max-width: 768px) 100vw"
              className="aspect-auto"
            />
          ) : (
            <Image
              src={'/default-avatar.jpg'}
              alt="profile-pic"
              fill
              sizes="(max-width: 768px) 100vw"
              className="aspect-auto"
            />
          )}
        </div>
        <div>
          <Title
            as="h2"
            className="mb-2 inline-flex items-center gap-3 text-xl font-bold   text-gray-900"
          >
            {title}
            <PiSealCheckFill className="h-5 w-5 text-primary md:h-6 md:w-6" />
          </Title>
          {description ? (
            <Text className="text-sm text-gray-500">{description}</Text>
          ) : null}
        </div>
        {children}
      </div>
    </div>
  );
}
