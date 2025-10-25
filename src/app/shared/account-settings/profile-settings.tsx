'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { SubmitHandler, Controller, useForm } from 'react-hook-form';
import { PiEnvelopeSimple, PiSealCheckFill } from 'react-icons/pi';
import { Form } from '@/components/ui/form';
import { Title, Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import toast from 'react-hot-toast';
import { Loader } from 'rizzui';
import {
  defaultValues,
  profileFormSchema,
  ProfileFormTypes,
} from '@/utils/validators/profile-settings.schema';
import FormGroup from '@/app/shared/form-group';
import { PhoneNumber } from '@/components/ui/phone-input';
import Select from '@/components/ui/select';
import UploadButton from '../upload-button';
import {
  useGetProfileDetailsQuery,
  useUpdateProfileMutation,
} from '@/services/user';
import { useGetCountriesListQuery } from '@/services/common';
import { pageSidesPadding } from '@/config/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { isEmpty } from 'lodash';

const FileUpload = dynamic(() => import('@/app/shared/file-upload'), {
  ssr: false,
});

export default function ProfileSettingsView() {
  const {
    data: userData,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProfileDetailsQuery({});

  const {
    data: countriesList = [],
    isLoading: isCountriesListLoading,
    isError: isCountriesListError,
  } = useGetCountriesListQuery({});

  const [updateProfile, result] = useUpdateProfileMutation();

  const methods = useForm({
    ...{ mode: 'onChange', defaultValues },
    resolver: zodResolver(profileFormSchema),
  });

  const onSubmit: SubmitHandler<ProfileFormTypes> = async (data) => {
    try {
      const formData = {
        firstName: data?.firstName,
        lastName: data?.lastName,
        mobile: data?.mobile,
        countryId: data?.country,
      };
      const res = await updateProfile(formData)?.unwrap();
      if (!res?.error) {
        toast.success(<Text as="b">{res.message}</Text>);
      }
    } catch (error) {
      toast.error(<Text as="b">Unable to udpate please try again</Text>);
    }
  };

  useEffect(() => {
    methods?.setValue('firstName', userData?.data?.firstName ?? '');
    methods?.setValue('lastName', userData?.data?.lastName ?? '');
    methods?.setValue('country', userData?.data?.country?.countryId ?? '');
    methods?.setValue('mobile', userData?.data?.mobile ?? '');
    methods?.setValue('email', userData?.data?.email ?? '');
  }, [userData, methods]);

  return (
    <>
      <Form<ProfileFormTypes>
        // validationSchema={profileFormSchema}
        onSubmit={onSubmit}
        methods={methods}
      // useFormProps={{ mode: 'onChange', defaultValues }}
      >
        {({ register, control, setValue, formState: { errors } }) => {

          return (
            <>
              <ProfileHeader
                profileAvatar={userData?.data?.profileAvatar}
                title={(userData?.data?.firstName) ? userData?.data?.firstName + ' ' + userData?.data?.lastName : userData?.data?.email}
                description="Update your photo and personal details."
              >
                {/* <UploadButton modalView={<FileUpload />} /> */}

                <div className="w-full sm:w-auto md:ms-auto">
                  <UploadButton
                    modalView={<FileUpload type="profile" />}
                    btnFor={'profile'}
                  />
                </div>
              </ProfileHeader>
              <div
                className={`mx-auto mb-10 grid w-full max-w-screen-2xl gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11 ${pageSidesPadding}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <FormGroup
                    title="First Name"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-span-full"
                      placeholder="First Name"
                      // prefixClassName="relative pe-2.5 before:w-[1px] before:h-[38px] before:absolute before:bg-gray-300 before:-top-[9px] before:right-0"
                      {...register('firstName')}
                      error={errors?.firstName?.message}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Last Name"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      className="col-span-full"
                      placeholder="Last Name"
                      // prefixClassName="relative pe-2.5 before:w-[1px] before:h-[38px] before:absolute before:bg-gray-300 before:-top-[9px] before:right-0"
                      {...register('lastName')}
                      error={errors?.lastName?.message}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Email"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Input
                      prefix={
                        <PiEnvelopeSimple className="h-6 w-6 text-gray-500" />
                      }
                      type="email"
                      disabled
                      value={userData?.data?.email}
                      className="col-span-full"
                      placeholder="georgia.young@example.com"
                    />
                  </FormGroup>
                  <FormGroup
                    title="Phone number"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <Controller
                      name="mobile"
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <PhoneNumber
                          label=""
                          country="ae"
                          onChange={onChange}
                          value={value}
                          error={errors?.mobile?.message}
                        />
                      )}
                    />
                  </FormGroup>
                  <FormGroup
                    title="Country"
                    className="flex-1 basis-full pt-7 @2xl:pt-9 @3xl:grid-cols-12 @3xl:pt-11 xl:!basis-[48%]"
                  >
                    <div className="col-span-full">
                      <Controller
                        control={control}
                        name="country"
                        render={({ field: { value, onChange } }) => (
                          <Select
                            label=""
                            labelClassName="text-gray-900"
                            dropdownClassName="p-2 gap-1 grid"
                            value={value}
                            onChange={onChange}
                            options={countriesList?.data ?? []}
                            getOptionValue={(option) => option.countryId}
                            displayValue={(selected) =>
                              (countriesList?.data ?? [])?.find(
                                (c: any) => c.countryId === selected
                              )?.name ?? 'Select Country'
                            }
                            error={errors?.country?.message as string}
                          />
                        )}
                      />
                    </div>
                  </FormGroup>
                </div>
              </div>
              <div className="mt-6 flex w-auto items-center justify-end  gap-3">
                <Button type="button" variant="outline" className="px-16">
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="solid"
                  className="px-16 dark:bg-gray-100 dark:text-white"
                  disabled={result?.isLoading}
                >
                  {result?.isLoading ? <Loader /> : 'Update'}
                </Button>
              </div>
            </>
          );
        }}
      </Form>
    </>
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
          {!isEmpty(profileAvatar) ? <Image src={profileAvatar} alt="profile-pic"
            fill
            sizes="(max-width: 768px) 100vw"
            className="aspect-auto"
          /> :
            <Image src={'/default-avatar.jpg'} alt="profile-pic"
              fill
              sizes="(max-width: 768px) 100vw"
              className="aspect-auto"
            />
          }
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
