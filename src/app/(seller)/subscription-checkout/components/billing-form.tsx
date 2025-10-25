'use client';

import { Controller, useFormContext } from 'react-hook-form';
import { PhoneNumber } from '@/components/ui/phone-input';
import { Input } from '@/components/ui/input';
import { Title } from '@/components/ui/text';
import Select from '@/components/ui/select';
import cn from '@/utils/class-names';
import { CheckoutFormParts } from './form-nav';
import NoSSR from '@/components/no-ssr';

interface AddressInfoProps {
  type: any;
  title?: string;
  className?: string;
  userData: any;
  countriesList: any;
  data: any;
}

export default function AddressInfo({
  type,
  title,
  countriesList,
  data,
}: AddressInfoProps) {
  const {
    register,
    control,
    formState: { errors },
  }: any = useFormContext();

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 @lg:gap-4 @2xl:gap-5',
        CheckoutFormParts.billingInfo
      )}
    >
      {title && (
        <Title as="h3" className="col-span-full font-semibold">
          {title}
        </Title>
      )}
      <NoSSR>
        <Input
          label="Customer Name"
          placeholder="Customer name"
          {...register(`${type}.customerName`)}
          // @ts-ignore
          error={errors?.[type]?.customerName?.message as string}
        />
        <Controller
          name={`${type}.phoneNumber`}
          control={control}
          render={({ field: { value, onChange } }) => (
            <PhoneNumber
              label="Phone Number"
              country="us"
              value={data?.data?.mobile}
              onChange={onChange}
              className="rtl:[&>.selected-flag]:right-0"
              inputClassName="rtl:pr-12"
              buttonClassName="rtl:[&>.selected-flag]:right-2 rtl:[&>.selected-flag_.arrow]:-left-6"
            />
          )}
        />
        <div className="placeholder-color-value">
          <Controller
            control={control}
            name={`${type}.country`}
            render={({ field: { value, onChange } }) => (
              <Select
                label="Country"
                placeholder={
                  data?.data?.country?.name
                    ? data?.data?.country?.name
                    : 'Select Country'
                }
                labelClassName="text-gray-900"
                dropdownClassName="p-2 gap-1 grid"
                value={value}
                onChange={onChange}
                options={countriesList?.data ?? []}
                getOptionValue={(option) => option.name}
                displayValue={(selected) =>
                  (countriesList?.data ?? [])?.find(
                    (c: any) => c.name === selected
                  )?.name ?? 'Select Country'
                }
                error={errors[type]?.country?.message as string}
              />
            )}
          />
        </div>
        <Input
          label="State"
          placeholder="State"
          {...register(`${type}.state`)}
          // @ts-ignore
          error={errors?.[type]?.state?.message as string}
        />
        <Input
          label="City"
          placeholder="City"
          {...register(`${type}.city`)}
          // @ts-ignore
          error={errors?.[type]?.city?.message as string}
        />
        <Input
          label="ZIP / Postcode"
          placeholder="ZIP / postcode"
          {...register(`${type}.zip`)}
          // @ts-ignore
          error={errors?.[type]?.zip?.message as string}
        />
        <Input
          label="Street Address"
          placeholder="Street Address"
          className="col-span-full"
          {...register(`${type}.street`)}
          // @ts-ignore
          error={errors?.[type]?.street?.message as string}
        />
      </NoSSR>
    </div>
  );
}
