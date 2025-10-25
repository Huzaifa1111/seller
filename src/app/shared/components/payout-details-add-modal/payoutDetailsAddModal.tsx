'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { PiXBold } from 'react-icons/pi';
import { Controller, SubmitHandler } from 'react-hook-form';
import { Title } from '@/components/ui/text';
import { Form } from '@/components/ui/form';
import Select from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import TrashIcon from '@/components/icons/trash';
import { useModal } from '@/app/shared/modal-views/use-modal';
import cn from '@/utils/class-names';
import { Input } from '@/components/ui/input';
 
import { SnippetType } from '@/data/snippets-and-templates';
 
import {
  createProductRequestSchema,
} from '@/utils/validators/create-demand-request-snippet.schema';
 import {
  useGetProductVariationsQuery,
  useAddDemandProductRequestMutation,
} from '@/services/demand-product-request';
import { PayoutDetailsAddSchema, PayoutDetailsSchemaTypes } from '@/utils/validators/payout-details-add-schema';
import { useAddPayoutDetailsMutation, useGetPayoutDetailsQuery } from '@/services/wallet';

 

interface EditProfileFormProps {
  data?: SnippetType;
  payoutDetails?: any;
  setPayoutDetails?: any;
  className?: string;
  type?: 'Create' | 'Update';
}

 
 
type FormInputType = PayoutDetailsSchemaTypes

export default function AddPayoutDetailsModalBox({
  className,
}: EditProfileFormProps) {
  

  const { closeModal } = useModal();
  // handler for API cal
  const [addPayoutDetailsRequest] = useAddPayoutDetailsMutation({});
  // state to select product type option
  const [selectedTypeOption, setSelectedTypeOption]: any = useState('');
  const [reset, setReset] = useState({});
  const [isLoading, setLoading] = useState(false);


 

  //  product type options
  const typeOptions = [
    {
      name: 'Bank',
      value: 'Bank',
    },
  ];

 
  const validationSchema: any = PayoutDetailsAddSchema;
 

  
  const onSubmit: SubmitHandler<FormInputType> = async (data: any) => {
    
 
    setLoading(true);

    // API call
    try {
      const res: any = await addPayoutDetailsRequest(data)?.unwrap();
      toast.success(res?.message);
      setLoading(false);
      closeModal();
    } catch (error: any) {
      setLoading(false);
      toast.error(error?.data?.message);
    }
  };

  return (
    <div className={cn('max-w-full rounded-md p-6', className)}>
      <div className="flex items-center justify-between">
        <Title as="h4" className="font-semibold">
          Add New Payout Details
        </Title>
        <ActionIcon variant="text" onClick={() => closeModal()}>
          <PiXBold className="h-5 w-5" />
        </ActionIcon>
      </div>

      <Form<FormInputType>
        onSubmit={onSubmit}
        resetValues={reset}
        validationSchema={validationSchema}
        className="mt-6 grid gap-6"
      >
        {({ register, control, formState: { errors } }: any) => {
          return (
            <div className='mb-2 flex flex-col w-full'>
            
             <Controller
                control={control}
                name="type"
                render={({ field: { value, onChange } }) => (
                  <Select
                    label="Select Type"
                    labelClassName="text-gray-900"
                    dropdownClassName="p-2 gap-1 grid"
                    value={value}
                    onChange={(e: any) => {
                      setSelectedTypeOption(e);
                      onChange(e);
                    }}
                    options={typeOptions || []}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected) =>
                      (typeOptions || [])?.find(
                        (c: any) => c.value === selected
                      )?.name ?? 'Select'
                    }
                    name="type"
                    error={
                      errors.type?.message === 'Required'
                        ? 'Type is required'
                        : ''
                    }
                   
                  />
                )}
              />

             <div className='mt-4 flex flex-row justify gap-5'>
                <Input
                    label={`Bank Name`}
                    placeholder={`Enter your bank name...`}
                    labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                    {...register('bankName')}
                    error={errors.bankName?.message}
                    className='w-full'
                />
              
                <Input
                label={`Account Holder Name`}
                placeholder={`Enter your account holder name...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('accountHolderName')}
                error={errors.accountHolderName?.message}
                className='w-full'
              />
             </div>


            
                <Input
                label={`IBAN Number`}
                placeholder={`Enter your bank IBAN NO (14 Digits)...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('IBAN')}
                error={errors.IBAN?.message}
                className='mt-4'
              />

              <Input
                label={`Account No (Optional)`}
                placeholder={`Enter your account no...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('accountNumber')}
                error={errors.accountNumber?.message}
                className='mt-4'
              />
              

              <Input
                label={`Current Password`}
                placeholder={`Enter your account password...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('password')}
                error={errors.password?.message}
                className='mt-4'
              />
               
              
              
              <div className="col-span-full mt-2 flex items-center justify-end">
                <Button
                  type="submit"
                  className="capitalize"
                  isLoading={isLoading}
                >
                  Submit
                </Button>
              </div>
            </div>
          );
        }}
      </Form>
    </div>
  );
}
