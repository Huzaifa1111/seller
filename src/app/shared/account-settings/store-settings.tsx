'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { SubmitHandler, Controller, useForm } from 'react-hook-form';
import { PiEnvelopeSimple, PiSealCheckFill } from 'react-icons/pi';
import { Form } from '@/components/ui/form';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast, { Toaster } from 'react-hot-toast';
import FormGroup from '@/app/shared/form-group';

import Select from '@/components/ui/select';
import {
  StoreSettingFormSchema,
  StoreSettingsTypes,
  defaultValues,
} from '@/utils/validators/store-settings.schema';
import { MdSms } from 'react-icons/md';
import UploadButton from '../upload-button';
import FileUpload from '../file-upload';
import { Loader } from '@/components/ui/loader';

import {
  useAddStoreDetailsMutation,
  useGetProfileDetailsQuery,
  useVerifyStoreDetailsMutation,
} from '@/services/user';
import { useGetCountriesListQuery } from '@/services/common';
import { pageSidesPadding } from '@/config/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { isEmpty } from 'lodash';

export default function ProfileSettingsView() {
  const {
    data: userData,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProfileDetailsQuery({});
  const storeData = userData?.data?.store;

  const [storeDetails, setStoreDetails] = useState({
    storeEmail: '',
    verificationCode: '',
  });

  const [verifyStoreDetails, { isLoading: isVerifyStoreLoading }] =
    useVerifyStoreDetailsMutation();
  const [addStoreDetails, { isLoading }] = useAddStoreDetailsMutation();
  const [businesEmailValidation, setBuisnesEmailValidation] = useState('');
  const [otpValidation, setOtpValidation] = useState('');

  const isStoreTrue = storeData?.status === 'pending';
  const isStoreVerified = storeData?.status === 'verified';
  const isOtpVerified = storeData?.status === 'otp_verified';
  const isStoreAdded =
    storeData && storeData.status != 'rejected' ? true : false;

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(StoreSettingFormSchema),
  });

  const onChangeHandler = (key: any, value: any) => {
    let duplicate: any = { ...storeDetails };
    duplicate[key] = value;
    setStoreDetails(duplicate);
  };
  const onSubmit: SubmitHandler<StoreSettingsTypes> = async (data) => {
    // if condition to check business email
    if (
      data.verifyType !== 'viaMessenger' &&
      /^(?!.+@(gmail|google|yahoo|outlook|hotmail|msn)\..+)(.+@.+\..+)$/.test(
        storeDetails?.storeEmail || ''
      ) === false
    ) {
      setBuisnesEmailValidation('Invalid Business Email');
    } else if (
      (data.verifyType === 'viaMessenger' || data.verifyType === 'viaEmail') &&
      storeDetails?.verificationCode === '' &&
      storeData !== undefined
    ) {
      setOtpValidation('Enter Verification Code');
    }
    // success scenario
    else {
      setBuisnesEmailValidation('');
      let formData = {
        name: data?.storeName,
        email: storeDetails?.storeEmail,
        link: data?.storeLink,
        verifyType: data?.verifyType,
        countryId: data?.storeCountryId,
        address: data?.storeAddress,
      };
      try {
        const res = storeDetails?.verificationCode
          ? await verifyStoreDetails({
            verifyCode: storeDetails?.verificationCode,
          })?.unwrap()
          : await addStoreDetails(formData).unwrap();
        if (!res?.error) {
          toast.success(<Text as="b">{res?.message}</Text>);
        }
      } catch (error: any) {
        toast.error(<Text as="b">{error?.data?.message}</Text>);
      }
    }
  };

  const {
    data: countriesList = [],
    isLoading: isCountriesListLoading,
    isError: isCountriesListError,
  } = useGetCountriesListQuery({});

  const CList = countriesList?.data?.filter(
    (item: any) => item.phoneCode == '971'
  );

  const verifyTypes = [
    { name: 'Via Store Email', value: 'viaEmail' },
    { name: 'Via Messenger', value: 'viaMessenger' },
  ];

  useEffect(() => {
    methods?.setValue('storeName', storeData?.name);
    // methods?.setValue('storeEmail', storeData?.email);
    methods?.setValue('storeLink', storeData?.link);
    methods?.setValue('verifyType', storeData?.verifyType);
    methods?.setValue('storeCountryId', storeData?.country?.countryId);
    methods?.setValue('storeAddress', storeData?.address);
    if (storeData?.email) {
      setStoreDetails({ ...storeDetails, storeEmail: storeData?.email });
    }
  }, [storeData, methods]);

  return (
    <>
      <Form<StoreSettingsTypes>
        // validationSchema={StoreSettingFormSchema}
        onSubmit={onSubmit}
        methods={methods}
      // useFormProps={{ mode: 'onChange', defaultValues }}
      >
        {({ register, control, watch, formState: { errors } }) => {
          return (
            <>
              <ProfileHeader
                logo={storeData?.logo}
                title={
                  !isEmpty(storeData?.name)
                    ? storeData?.name
                    : userData?.data?.email
                }
                description="Update your store logo and details."
                isOtpVerified={isOtpVerified}
              >
                <div className="w-full sm:w-auto md:ms-auto">
                  <UploadButton
                    modalView={<FileUpload type="store" />}
                    btnFor={'store'}
                  />
                </div>
              </ProfileHeader>

              <div
                className={`mx-auto mb-10 grid w-full max-w-screen-2xl gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11 ${pageSidesPadding}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <FormGroup
                    title="Store Name"
                    className="flex-1 basis-full pt-7 @2xl:pt-9  @3xl:grid-cols-6 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-lg-6"
                      placeholder="Store Name"
                      // prefixClassName="relative pe-2.5 before:w-[1px] before:h-[38px] before:absolute before:bg-gray-300 before:-top-[9px] before:right-0"
                      {...register('storeName')}
                      error={errors.storeName?.message}
                      disabled={isStoreAdded}
                    />
                  </FormGroup>

                  <FormGroup
                    title="Store Address"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-6 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-lg-6"
                      placeholder="Store Address"
                      // prefixClassName="relative pe-2.5 before:w-[1px] before:h-[38px] before:absolute before:bg-gray-300 before:-top-[9px] before:right-0"
                      {...register('storeAddress')}
                      error={errors.storeAddress?.message}
                      disabled={isStoreAdded}
                    />
                  </FormGroup>

                  <FormGroup
                    title="Store Country"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <div className="col-span-full">
                      <Controller
                        control={control}
                        name="storeCountryId"
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label=""
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid"
                            value={value}
                            onChange={onChange}
                            options={CList || []}
                            getOptionValue={(option) => option.countryId}
                            displayValue={(selected) =>
                              (CList || [])?.find(
                                (c: any) => c.countryId === selected
                              )?.name ?? 'Select Country'
                            }
                            error={errors?.storeCountryId?.message as string}
                            disabled={isStoreAdded}
                          />
                        )}
                      />
                    </div>
                  </FormGroup>

                  <FormGroup
                    title="Store Link"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      type="url"
                      className="col-span-full"
                      prefix=""
                      prefixClassName="relative pe-2.5 before:w-[1px] before:h-[38px] before:absolute before:bg-gray-300 before:-top-[9px] before:right-0"
                      placeholder="Enter your website url"
                      {...register('storeLink')}
                      error={errors.storeLink?.message}
                      disabled={isStoreAdded}
                    />
                  </FormGroup>

                  <FormGroup
                    title="Verify Via"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Controller
                      control={control}
                      name="verifyType"
                      render={({ field: { value, onChange } }) => (
                        <Select
                          label=""
                          labelClassName="text-gray-900"
                          dropdownClassName="p-2 gap-1 grid"
                          value={value}
                          onChange={onChange}
                          options={verifyTypes}
                          getOptionValue={(option) => option.value}
                          displayValue={(selected) =>
                            verifyTypes?.find((c: any) => c.value === selected)
                              ?.name ?? ''
                          }
                          error={errors?.verifyType?.message as string}
                          disabled={isStoreAdded}
                        />
                      )}
                    />
                  </FormGroup>
                  {watch('verifyType', '') == 'viaEmail' && (
                    <FormGroup
                      title="Business Email"
                      className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                    >
                      <Input
                        prefix={
                          <PiEnvelopeSimple className="h-6 w-6 text-gray-500" />
                        }
                        // label="e.g info@yourstore.com"
                        type="email"
                        className="col-span-full"
                        placeholder="Enter your business email"
                        // {...register('storeEmail')}
                        error={businesEmailValidation}
                        value={storeDetails?.storeEmail}
                        onChange={(e) => {
                          onChangeHandler('storeEmail', e.target.value);
                          setBuisnesEmailValidation('');
                        }}
                        // error={errors.storeEmail?.message}
                        disabled={isStoreAdded}
                      />
                    </FormGroup>
                  )}

                  {storeData && isStoreTrue && (
                    <FormGroup
                      title="OTP"
                      className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                    >
                      <Input
                        prefix={<MdSms className="h-6 w-6 text-gray-500" />}
                        type="number"
                        className="col-span-full"
                        placeholder="Enter Otp sent to your email"
                        // {...register('verificationCode')}
                        onChange={(e) => {
                          onChangeHandler('verificationCode', e.target.value);
                          setOtpValidation('');
                        }}
                        error={otpValidation}
                        disabled={isOtpVerified || isStoreVerified}
                      />
                    </FormGroup>
                  )}
                </div>
              </div>
              {
                <div className="mt-6 flex w-auto items-center justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="px-16"
                    disabled={isStoreVerified || isOtpVerified}
                  >
                    Cancel
                  </Button>
                  {isStoreTrue ? (
                    <Button
                      type="submit"
                      variant="solid"
                      className="px-16 dark:bg-gray-100 dark:text-white"
                      disabled={isVerifyStoreLoading}
                    >
                      {isVerifyStoreLoading ? <Loader /> : 'Verify Now'}
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isStoreVerified || isOtpVerified}
                      variant="solid"
                      className="px-16 dark:bg-gray-100 dark:text-white"
                    >
                      {isLoading ? <Loader /> : 'Submit Details'}
                    </Button>
                  )}
                </div>
              }
            </>
          );
        }}
      </Form>
      <Toaster />
    </>
  );
}

export function ProfileHeader({
  title,
  description,
  children,
  logo,
  isOtpVerified,
}: React.PropsWithChildren<{
  title: string;
  description?: string;
  logo: string;
  isOtpVerified?: boolean;
}>) {
  return (
    <div className="relative z-0  px-4 pt-28 before:absolute before:left-0 before:top-0 before:h-40 before:w-full before:bg-gradient-to-r before:from-[#F8E1AF] before:to-[#F6CFCF] @3xl:pt-[190px] @3xl:before:h-[calc(100%-120px)] md:-mx-5 md:px-5 lg:-mx-8 lg:px-8 xl:mx-6 xl:px-6 3xl:-mx-[33px] 3xl:px-[33px] 4xl:-mx-10 4xl:px-10 dark:before:from-[#bca981] dark:before:to-[#cbb4b4]">
      <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-wrap items-end justify-start gap-6 border-b border-dashed border-gray-300 pb-10">
        <div className="relative -top-1/3 aspect-square w-[110px] overflow-hidden rounded-full border-[6px] border-white bg-gray-100 shadow-profilePic @2xl:w-[130px] @5xl:-top-2/3 @5xl:w-[150px] 3xl:w-[200px] dark:border-gray-50">
          {!isEmpty(logo) ? (
            <Image
              src={logo}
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
            {isOtpVerified && (
              <PiSealCheckFill className="h-5 w-5 text-primary md:h-6 md:w-6" />
            )}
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
