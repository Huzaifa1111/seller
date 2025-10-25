'use client';

import { useEffect, useState } from 'react';
import { PiXBold } from 'react-icons/pi';
import { Controller, SubmitHandler } from 'react-hook-form';
import { Title } from '@/components/ui/text';
import { Form } from '@/components/ui/form';
import Select from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ActionIcon } from '@/components/ui/action-icon';
import { useModal } from '@/app/shared/modal-views/use-modal';
import cn from '@/utils/class-names';
import { Input } from '@/components/ui/input';
import dynamic from 'next/dynamic';
import Spinner from '@/components/ui/spinner';
import {
  CreateSnippetInput,
  createProductRequestSchema,
} from '@/utils/validators/create-demand-request-snippet.schema';
import { CreateTemplateInput } from '@/utils/validators/create-template.schema';
import { useGetProductVariationsQuery } from '@/services/demand-product-request';

const QuillEditor = dynamic(() => import('@/components/ui/quill-editor'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[111px] place-content-center">
      <Spinner />
    </div>
  ),
});

interface EditProfileFormProps {
  selectedProduct?: any;
  title?: TitleType;
  className?: string;
  type?: 'Create' | 'Update';
}

const initialValues = {
  name: '',
  folder: '',
  snippet: '',
};

type TitleType = 'Request' | 'template' | 'snippet';

type FormInputType = CreateSnippetInput | CreateTemplateInput;

export default function CreateSnippetTemplateForm({
  selectedProduct,
  type = 'Create',
  title,
  className,
}: EditProfileFormProps) {
  // query call for all variations
  const {
    data,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProductVariationsQuery({ page: `?page=1&limit=10` });
  const { closeModal } = useModal();
  // handler for API cal
  // state to select product type option
  const [selectedTypeOption, setSelectedTypeOption]: any = useState('');
  const [reset, setReset] = useState({});
  const [isLoading, setLoading] = useState(false);
  const [variationOptions, setVariationOptions]: any = useState();
  // validations state
  const [variationValidation, setVariationValidation] = useState('');
  // state to add multiple variations
  const [selectedVariations, setSelectedVariations]: any = useState([
    {
      variation: '',
      subVariations: '',
      allSubVariationsOptions: [],
      variationQty: '',
    },
  ]);

  useEffect(() => {
    if (data) {
      // setVariationOptions(data?.data?.data);
      setSelectedTypeOption(selectedProduct?.productType);
      // to add selected variables if user have
      if (selectedProduct?.productType === 'variable') {
        let variables: any = [];
        let remaingDropdownOptions: any = [];
        selectedProduct?.variations?.map((item: any) => {
          item?.subVariations?.map((key: any) => {
            variables?.push({
              variation: item?.slug,
              subVariations: key?.slug,
              allSubVariationsOptions: item?.subVariations,
              variationQty: key?.qty,
            });
          });
        });
        setSelectedVariations(variables);
        // to remove selected variation in dropdown
        data?.data?.data?.map((item: any) => {
          variables?.map((key: any) => {
            if (item.slug !== key.variation) {
              remaingDropdownOptions?.push(item);
            }
          });
        });
        setVariationOptions(remaingDropdownOptions);
      } else {
        setVariationOptions(data?.data?.data);
      }
    }
  }, [data]);

  //* handler to push new object to state to show new variation. *//

  //  product type options
  const typeOptions = [
    {
      name: 'fixed',
      value: 'fixed',
    },
    {
      name: 'variable',
      value: 'variable',
    },
  ];

  // variation schema for validations
  const validationSchema: any = createProductRequestSchema;

  // onSubmithandler
  const responseData = data;
  const onSubmit: SubmitHandler<FormInputType> = async (data: any) => {
    // to check productType validation
    //
  };
  // color handler 2
  const colorHandler: any = (item: any) => {
    if (item.status === 'pending' || item.status === 'processing') {
      return '#f5a622';
    }
    if (
      item.status === 'accepted' ||
      item.status === 'completed' ||
      item.status === 'partial_completed'
    ) {
      return '#068848';
    }
    if (item.status === 'rejected' || item.status === 'cancelled') {
      return 'red';
    }
  };

  return (
    <div className={cn('max-w-full rounded-md p-6', className)}>
      <div className="flex items-center justify-between">
        <Title as="h4" className="font-semibold">
          {/* {type} {title} */}
          On Demand Product Request Details
        </Title>
        <ActionIcon variant="text" onClick={() => closeModal()}>
          <PiXBold className="h-5 w-5" />
        </ActionIcon>
      </div>
      {selectedProduct?.reason && selectedProduct?.reason !== undefined && (
        <div
          className={` mt-2 rounded-md border  px-2 py-2`}
          style={{ borderColor: colorHandler(selectedProduct) }}
        >
          <h5 style={{ color: colorHandler(selectedProduct) }}>
            {selectedProduct?.status?.charAt(0).toUpperCase() +
              selectedProduct?.status.slice(1)}
          </h5>
          <p
            className={`pt-2`}
            style={{ color: colorHandler(selectedProduct) }}
          >
            {selectedProduct?.reason}
          </p>
        </div>
      )}
      <Form<FormInputType>
        onSubmit={onSubmit}
        resetValues={reset}
        validationSchema={validationSchema}
        useFormProps={{
          defaultValues: {
            title: selectedProduct?.title,
            referenceLink: selectedProduct?.referrenceLink,
            productType: selectedProduct?.productType,
            qty: selectedProduct?.qty,
            message: selectedProduct?.message,
          },
        }}
        className="mt-6 grid gap-6"
      >
        {({ register, control, formState: { errors } }: any) => {
          return (
            <>
              <Input
                label={`Title`}
                placeholder={`Enter your title name...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('title')}
                disabled
                error={errors.title?.message}
              />
              <Input
                label={`Reference Link`}
                placeholder={`Enter your Reference Link...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('referenceLink')}
                disabled
                error={errors.referenceLink?.message}
              />
              <Controller
                control={control}
                name="productType"
                render={({ field: { value, onChange } }) => (
                  <Select
                    label="Product Type"
                    labelClassName="text-gray-900"
                    dropdownClassName="p-2 gap-1 grid"
                    value={value}
                    onChange={(e: any) => {
                      setSelectedTypeOption(e);
                      onChange(e);
                    }}
                    disabled
                    options={typeOptions || []}
                    getOptionValue={(option) => option.value}
                    displayValue={(selected) =>
                      (typeOptions || [])?.find(
                        (c: any) => c.value === selected
                      )?.name ?? 'Select'
                    }
                    name="productType"
                    error={
                      errors.productType?.message === 'Required'
                        ? 'Product Type is required'
                        : ''
                    }
                    // disabled={isStoreAdded}
                  />
                )}
              />
              {selectedTypeOption === 'fixed' && (
                <div>
                  <Input
                    label={`Quantity`}
                    placeholder={``}
                    name="qty"
                    labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                    {...register('qty')}
                    type="number"
                    disabled
                    onChange={(e) => {
                      setVariationValidation('');
                    }}
                    error={errors.qty?.message}
                  />
                  {variationValidation !== '' && (
                    <div className="mt-0.5 text-xs text-red">
                      {variationValidation}
                    </div>
                  )}
                </div>
              )}
              {selectedTypeOption === 'variable' && (
                <div>
                  {selectedVariations?.map((item: any, index: any) => (
                    <div
                      className="mb-2 flex w-full items-center justify-between"
                      key={index}
                    >
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[32%]">
                        <Controller
                          control={control}
                          name="variation"
                          render={({ field: { value, onChange } }) => (
                            <Select
                              label="Variations"
                              labelClassName="text-gray-900"
                              dropdownClassName="p-2 gap-1 grid"
                              value={item?.variation}
                              disabled
                              options={variationOptions || []}
                              getOptionValue={(option) => option?.slug}
                              displayValue={(selected) =>
                                (data?.data?.data || [])?.find(
                                  (c: any) => c?.slug === selected
                                )?.name ?? 'Select'
                              }
                              name="variation"
                              error={errors?.variationsId?.message as string}
                            />
                          )}
                        />
                      </div>
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[32%]">
                        <Controller
                          control={control}
                          name="subVariations"
                          render={({ field: { value, onChange } }) => (
                            <Select
                              label="Sub Variations"
                              labelClassName="text-gray-900"
                              dropdownClassName="p-2 gap-1 grid"
                              value={item.subVariations}
                              disabled
                              options={item?.allSubVariationsOptions || []}
                              getOptionValue={(option) => option?.slug}
                              displayValue={(selected) =>
                                (item?.allSubVariationsOptions || [])?.find(
                                  (c: any) => c?.slug === selected
                                )?.name ?? 'Select'
                              }
                              name="subVariations"
                            />
                          )}
                        />
                      </div>
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[32%]">
                        <Input
                          label={`Quantity`}
                          placeholder={``}
                          value={
                            item.variationQty !== '' ? item.variationQty : ''
                          }
                          defaultValue={item.variationQty}
                          labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                          {...register('variationQty')}
                          disabled
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="view-demand-product-container ">
                <Controller
                  control={control}
                  name={'message'}
                  render={({ field: { onChange, value } }) => (
                    <QuillEditor
                      value={value}
                      readOnly
                      label={`Message`}
                      error={
                        errors.message?.message === 'Required'
                          ? 'Message is required'
                          : ''
                      }
                      className="cursor-none bg-[#eee] [&>.ql-container_.ql-editor]:min-h-[100px]"
                      labelClassName="bg-white mb-0 pb-[6px] font-medium text-gray-900 dark:text-white capitalize"
                    />
                  )}
                />
              </div>
              <div className="col-span-full mt-2 flex items-center justify-end">
                <Button className="capitalize" onClick={() => closeModal()}>
                  Cancel
                </Button>
              </div>
            </>
          );
        }}
      </Form>
    </div>
  );
}
