'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import { AdvancedRadio, RadioGroup } from '@/components/ui/advanced-radio';
import { PiCheckCircleFill } from 'react-icons/pi';
import { CheckoutFormParts } from './form-nav';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { sellerRoutes } from '@/config/routes';

export default function PaymentMethod({
  className,
  subscriptionCheckout,
}: {
  className?: string;
  subscriptionCheckout?: any;
}) {
  const {
    register,
    control,
    formState: { errors },
  }: any = useFormContext();
  const [collapseOpen, setCollapseOpen] = useState(true);

  const paymentMethod = useWatch({
    control,
    name: 'paymentMethod',
  });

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
    <div className={cn(CheckoutFormParts.paymentMethood)}>
      <Title as="h4" className="mb-3.5 font-semibold @2xl:mb-5">
        Payment Method{' '}
        <span className="!text-[14px] text-[red]">
          {errors?.paymentMethod?.message === 'Required' &&
            '(Please Select Any Payment Method)'}
        </span>
      </Title>
      {subscriptionCheckout?.paymentMethods?.length !== 0 ? (
        <div className="space-y-4 [&_label]:block">
          <Controller
            name="paymentMethod"
            control={control}
            render={({ field: { value, onChange } }) => (
              <RadioGroup
                value={value}
                setValue={(e) => {
                  onChange(e);
                  setCollapseOpen(false);
                }}
                className="grid gap-4"
              >
                {subscriptionCheckout?.paymentMethods?.map((item: any) => (
                  <AdvancedRadio
                    key={item?.id}
                    name="paymentMethod"
                    value={item?.id}
                    checked={item?.id === paymentMethod ? true : false}
                    className="relative rounded-lg border border-gray-200 p-4 hover:cursor-pointer hover:border-gray-600 peer-checked:border-gray-900 @xs:p-6 @2xl:py-8"
                    inputClassName="[&:checked~span>.icon]:block [&:checked~span]:ring-1 [&:checked~span]:ring-offset-0 [&:checked~span]:ring-gray-1000 [&:checked~span]:!border-gray-1000"
                  >
                    <span className="flex flex-col gap-4 @md:flex-row @md:items-center @md:gap-6">
                      <span className="inline-flex @md:shrink-0">
                        <Image
                          src={imageHandler(item?.card?.brand)}
                          alt={item?.card?.brand}
                          height={60}
                          width={80}
                          className="object-contain"
                        />
                      </span>
                      <span className="block">
                        <Title
                          as="h6"
                          className="mb-2.5 block text-base font-medium @md:mb-2"
                        >
                          {item?.card?.brand?.toUpperCase()}
                        </Title>
                        <Text
                          as="span"
                          className="block font-normal leading-[1.85] @md:pe-10"
                        >
                          Card No: **** **** **** {item?.card?.last4}
                        </Text>
                        <Text
                          as="span"
                          className="block font-normal leading-[1.85] @md:pe-10"
                        >
                          Expiry: {item?.card?.exp_month}/{item?.card?.exp_year}
                        </Text>
                      </span>
                    </span>
                    <PiCheckCircleFill className="icon absolute right-4 top-4 hidden h-6 w-6 text-gray-1000 @xs:right-6 @xs:top-6 rtl:left-4 rtl:right-auto @xs:rtl:left-6" />
                  </AdvancedRadio>
                ))}
              </RadioGroup>
            )}
          />
        </div>
      ) : (
        <Link href={sellerRoutes?.settings?.billing} className="w-full">
          <Button className="w-full text-base @md:h-12 dark:bg-gray-100 dark:text-white dark:active:bg-gray-100">
            Add Payment Method
          </Button>
        </Link>
      )}
    </div>
  );
}
