'use client';

import React, { useEffect, useMemo, useState } from 'react';
import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { RadioGroup } from '@/components/ui/radio-group';
import { useModal } from '@/app/shared/modal-views/use-modal';
import HorizontalFormBlockWrapper from '@/app/shared/account-settings/horiozontal-block';
import {
  PiCheckCircleFill,
  PiFire,
  PiPlusBold,
  PiStackSimple,
} from 'react-icons/pi';
import { AdvancedRadio } from '@/components/ui/advanced-radio';
import BillingHistoryTable from '../../subscription-checkout/components/billing-history/table';
import AddBillingCardModalView from '@/app/shared/account-settings/modal/add-billing-card';
import MasterCardIcon from '@/components/icons/mastercard';
import VisaIcon from '@/components/icons/visa';
import ApplePayIcon from '@/components/icons/apple-pay';
import {
  useAllSubscriptionListsQuery,
  useGetSubscriptionHistoryQuery,
} from '@/services/subscriptions';
import Link from 'next/link';
import { sellerRoutes } from '@/config/routes';
import Spinner from '@/components/ui/spinner';

let plansOptions: any = [
  {
    icon: <PiStackSimple className="h-4 w-4 text-gray-900" />,
    title: 'Basic Plan - Free For Life',
    description:
      '<ul><li>Free For Life with No Charges</li><li>Access to all dashboard features</li><li>Upload limited Orders files upto 5 per month with 10 Order Per File</li><li>Access To Products Catalog</li><li>Reports &amp; Statistics</li></ul> ',
    value: 'basic',
    href: '#',
  },
];

const cardsOptions = [
  {
    icon: <MasterCardIcon className="" />,
    title: 'Mastercard ending in 2321',
    expiry: '06/24',
    default: true,
    value: 'mastercard',
  },
  {
    icon: <VisaIcon className="" />,
    title: 'Visa ending in 22021',
    expiry: '06/23',
    default: false,
    value: 'visa',
  },
  {
    icon: <ApplePayIcon className="dark:invert" />,
    title: 'ApplePay ending in 2029',
    expiry: '06/24',
    default: false,
    value: 'applepay',
  },
];

export default function BillingSettingsView() {
  const [lastRecordId, setLastIndexId] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [historyData, setHistoryData]: any = useState([]);
  const { data: allSubscriptions, isLoading: isSubscriptionLoading } =
    useAllSubscriptionListsQuery({});

  const {
    data: allSubscriptionsHistory,
    isFetching: isSubscriptionHistoryLoading,
  } = useGetSubscriptionHistoryQuery({
    limit: 10,
    customerId: allSubscriptions?.data?.customerId,
    startingAfter: lastRecordId,
  });

  const handlePaginate = () => {
    if (allSubscriptionsHistory?.data?.hasMore) {
      setPageSize(pageSize + 10);
      setLastIndexId(
        allSubscriptionsHistory?.data?.data[
          allSubscriptionsHistory?.data?.data?.length - 1
        ]?.id
      );
      setHistoryData([...historyData, ...allSubscriptionsHistory?.data?.data]);
    }
  };

  // to show dynmic data and update the state when data is loaded from API
  const allPlans = useMemo(() => {
    return plansOptions?.concat(allSubscriptions?.data?.plans?.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allSubscriptions]);

  let historyRecords: any = [];
  // to show dynmic data and update the state when data is loaded from API
  const tableHistoryData = useMemo(() => {
    allSubscriptionsHistory &&
      [...historyData, ...allSubscriptionsHistory?.data?.data]?.map(
        (item: any) => {
          historyRecords?.push(item);
        }
      );
    return historyRecords;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allSubscriptionsHistory]);

  // to get selected option for subscription
  const selectedSubscriptionOption = useMemo(() => {
    return allPlans?.find((plan: any) => {
      // Check if there's an object in arr2 with the same properties
      return tableHistoryData?.some((history: any) => {
        return plan?.default_price === history?.plan_price_id &&
          history?.status === 'active'
          ? plan
          : false;
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allPlans, tableHistoryData]);

  return (
    <>
      <HorizontalFormBlockWrapper
        childrenWrapperClassName="gap-0 @lg:gap-0"
        title="Subscription Plans"
        titleClassName="text-xl font-semibold"
        description="Pick a plan that fits you"
      />
      {isSubscriptionHistoryLoading || isSubscriptionLoading ? (
        <div className="my-10 flex h-full items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : (
        <React.Fragment>
          <HorizontalFormBlockWrapper
            title="Available Plan's"
            description="You will be charged every month if you go with premimum plan"
            descriptionClassName="max-w-md"
            childrenWrapperClassName="@3xl:grid-cols-1 max-w-5xl w-full"
          >
            <div>
              <CurrentPlans
                selectedSubscriptionOption={selectedSubscriptionOption}
                allPlans={allPlans}
              />
            </div>
          </HorizontalFormBlockWrapper>
          <div className="mt-8 xl:mt-10">
            <div className="mb-5 flex items-center justify-between">
              <Title as="h5" className="text-[17px] font-semibold">
                Subscription Billing History
              </Title>
            </div>
            <BillingHistoryTable
              customerId={allSubscriptions?.data?.customerId}
              data={allSubscriptionsHistory?.data}
              allTableRecords={tableHistoryData}
              handlePaginate={handlePaginate}
              pageSize={pageSize}
              setLastIndexId={setLastIndexId}
              setHistoryData={setHistoryData}
            />
          </div>
        </React.Fragment>
      )}
    </>
  );
}

export function CurrentPlans({ allPlans, selectedSubscriptionOption }: any) {
  const [currentPlan, setCurrentPlan] = useState('basic');
  // useEffect to check selected option if exist
  useEffect(() => {
    if (selectedSubscriptionOption) {
      setCurrentPlan(selectedSubscriptionOption?.id);
    }
  }, [selectedSubscriptionOption]);

  return (
    <div>
      <RadioGroup
        value={currentPlan}
        setValue={setCurrentPlan}
        className="flex flex-col gap-5"
      >
        {allPlans.map((plan: any, index: any) => (
          <AdvancedRadio
            key={`plan-${index}`}
            name="current_plans"
            value={plan?.value ? plan?.value : plan?.id}
            onChange={() =>
              setCurrentPlan(plan?.value ? plan?.value : plan?.id)
            }
            checked={plan?.value === currentPlan || plan?.id === currentPlan}
            className="flex flex-col space-y-2 rounded-xl border border-gray-300 p-5 text-sm hover:cursor-pointer hover:border-gray-900"
            inputClassName="[&:checked~span_div>.icon]:block [&:checked~span]:ring-1 [&:checked~span]:ring-offset-0 [&:checked~span]:ring-gray-900 [&:checked~span]:!border-gray-900"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-100">
                {plan?.icon ? (
                  plan?.icon
                ) : (
                  <PiFire className="h-4 w-4 text-gray-900" />
                )}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between">
                  <Title
                    as="h6"
                    className="mb-1 text-sm font-medium text-gray-900"
                  >
                    {plan?.title
                      ? plan?.title
                      : plan?.name + ` - ${plan?.price} AED/Month`}
                  </Title>
                  <PiCheckCircleFill className="icon hidden h-6 w-6 flex-shrink-0 text-gray-900" />
                </div>
                <ul
                  className="!list-disc text-gray-500"
                  dangerouslySetInnerHTML={{ __html: plan?.description }}
                ></ul>
              </div>
            </div>
            {plan?.id === currentPlan &&
              (plan?.id === selectedSubscriptionOption?.id ? (
                <div className="flex justify-end">
                  <Button className="dark:bg-gray-200 dark:text-white" disabled>
                    Subscribed
                  </Button>
                </div>
              ) : (
                <Link
                  href={`${sellerRoutes?.subscriptionCheckout}?subscription=${plan?.value ? plan?.value : plan?.id
                    }`}
                  className="flex justify-end"
                >
                  <Button className="dark:bg-gray-200 dark:text-white">
                    Subscribe
                  </Button>
                </Link>
              ))}
          </AdvancedRadio>
        ))}
      </RadioGroup>
    </div>
  );
}

export function CardDetails() {
  const [paymentMethod, setPaymentMethod] = useState('mastercard');
  const { openModal } = useModal();

  return (
    <div>
      <div className="flex flex-col gap-4">
        {cardsOptions.map((cards, index) => (
          <AdvancedRadio
            key={`cards-${index}`}
            name="card_details"
            onChange={() => setPaymentMethod(cards.value)}
            defaultChecked={cards.value === paymentMethod}
            value={cards.value}
            className="flex gap-3 rounded-xl border border-gray-300 p-5 text-sm hover:cursor-pointer hover:border-gray-900"
            inputClassName="[&:checked~span_div>.icon]:block [&:checked~span]:ring-1 [&:checked~span]:ring-offset-0 [&:checked~span]:ring-gray-900 [&:checked~span]:!border-gray-900"
          >
            <div className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md border border-gray-100 px-2 py-1.5">
              {cards.icon}
            </div>
            <div className="block">
              <Title as="h6" className="mb-1 text-sm font-medium">
                {cards.title}
              </Title>
              <Text as="p">
                Expiry in <span className="font-medium">{cards.expiry}</span>
              </Text>
              <div className="mt-2 flex gap-3">
                <Button
                  variant="text"
                  className={cn(
                    'h-auto p-0',
                    cards.default && 'bg-transparent text-gray-500'
                  )}
                  disabled={cards.default}
                >
                  Set as Default
                </Button>
                <Button
                  variant="text"
                  className={cn('h-auto p-0 text-gray-900')}
                >
                  Edit
                </Button>
              </div>
            </div>
            {cards.value === paymentMethod ? (
              <PiCheckCircleFill className="icon ms-auto h-6 w-6 flex-shrink-0 text-gray-900" />
            ) : (
              <div className="relative ms-auto flex h-5 w-5 items-center justify-center rounded-full border border-gray-300"></div>
            )}
          </AdvancedRadio>
        ))}
      </div>

      <div>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
          onClick={() =>
            openModal({
              view: <AddBillingCardModalView />,
            })
          }
        >
          <PiPlusBold className="me-2 h-4 w-4" />
          <span>Add new card</span>
        </Button>
      </div>
    </div>
  );
}
