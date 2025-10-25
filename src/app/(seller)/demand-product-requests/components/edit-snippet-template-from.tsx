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
import dynamic from 'next/dynamic';
import Spinner from '@/components/ui/spinner';
import {
  CreateSnippetInput,
  createProductRequestSchema,
} from '@/utils/validators/create-demand-request-snippet.schema';
import { CreateTemplateInput } from '@/utils/validators/create-template.schema';
import {
  useGetProductVariationsQuery,
  useUpdateDemandProductRequestMutation,
} from '@/services/demand-product-request';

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
  demandRequests?: any;
  setDemanRequests?: any;
  title: TitleType;
  className?: string;
  type?: 'Create' | 'Update';
}

const initialValues = {
  name: '',
  folder: '',
  snippet: '',
};

type TitleType = 'template' | 'snippet' | 'Request';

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
  const [updateDemandProductRequest] = useUpdateDemandProductRequestMutation(
    {}
  );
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
      setSelectedTypeOption(selectedProduct?.productType);
      // to add selected variables if user have
      if (selectedProduct?.productType === 'variable') {
        let variables: any = [];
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
        setVariationOptions(data?.data?.data);
      } else {
        setVariationOptions(data?.data?.data);
      }
    }
  }, [data]);

  //* handler to push new object to state to show new variation. *//
  const addNewVariationHandler = () => {
    // adding new emty object in array
    setSelectedVariations([
      ...selectedVariations,
      {
        variation: '',
        subVariations: '',
        allSubVariationsOptions: [],
        variationQty: '',
      },
    ]);
  };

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

  // handler for onChnage to save selected Variation values
  const onChangeVariationHandler = (key: any, index: any, value: any) => {
    // if condition for variation
    if (key === 'variation') {
      // to add first record if variation is empty
      if (
        selectedVariations?.length === 1 &&
        selectedVariations[0].variation === ''
      ) {
        let variationDuplicate = [...selectedVariations];
        variationDuplicate[index].variation = value?.slug;
        variationDuplicate[index].subVariations = '';
        variationDuplicate[index].subVariations = '';
        variationDuplicate[index].variationQty = '';
        variationDuplicate[index].allSubVariationsOptions =
          value?.subVariations;
        setSelectedVariations(variationDuplicate);
      }
      // update the index value and to switch variation
      else {
        let variationDuplicate = [...selectedVariations];
        variationDuplicate[index].variation = value?.slug;
        variationDuplicate[index].subVariations = '';
        variationDuplicate[index].variationQty = '';
        variationDuplicate[index].allSubVariationsOptions =
          value?.subVariations;
        setSelectedVariations(variationDuplicate);
      }
    }
    // else to add sub variation and variationQty
    else if (key === 'subVariations') {
      let variationDuplicate = [...selectedVariations];
      variationDuplicate[index][key] = value;
      setSelectedVariations(variationDuplicate);
    }
    //
    else {
      let variationDuplicate = [...selectedVariations];
      variationDuplicate[index][key] = value;
      setSelectedVariations(variationDuplicate);
    }
    setVariationValidation('');
  };

  // deleteHandler for variation
  const deleteVariationHandler = (index: any, value: any) => {
    // to remove from selected option
    const remainingSelectedoptions = selectedVariations?.filter(
      (key: any, subIndex: any) => subIndex !== index
    );
    setSelectedVariations(remainingSelectedoptions);
  };

  // variationValidationHandler
  const variationValidationHandler = () => {
    // subvariation array to check an empty data exist or not
    const variations = selectedVariations?.filter(
      (key: any) => key.variation === ''
    );
    const variationSubOption = selectedVariations?.filter(
      (key: any) => key.subVariations === ''
    );
    const variationQty = selectedVariations?.filter(
      (key: any) => key.variationQty === ''
    );
    // if variation is not selected
    if (variations?.length > 0 || selectedVariations?.length === 0) {
      setVariationValidation('Variation is not selected');
      return true;
    }
    // else if for sub variation options to check
    else if (variationSubOption?.length > 0) {
      setVariationValidation('Variation Sub option is not selected');
      return true;
    }
    // else if for sub variation options to check
    else if (variationQty?.length > 0) {
      setVariationValidation('Variation Qunatity is not added');
      return true;
    }
    setVariationValidation('');
    return false;
  };

  // onSubmithandler
  const responseData = data;
  const onSubmit: SubmitHandler<FormInputType> = async (data: any) => {
    // to check productType validation
    if (
      data?.productType === 'variable' &&
      variationValidationHandler() === true
    ) {
      return;
    } else if (data?.qty === '') {
      setVariationValidation('Please Select Quantity');
      return;
    }
    // else part to hit an API call
    setLoading(true);
    // payload
    let payload: any = {
      _id: selectedProduct?.id,
      title: data?.title,
      message: data?.message,
      productType: data?.productType,
      referrenceLink: data?.referenceLink,
    };
    // to check qty for productType === 'fixed'
    if (data?.productType === 'fixed') {
      payload = { ...payload, qty: data?.qty };
    }
    // to check qty
    else {
      let allSelectedVariations: any = [];
      // to compare sub options and create payload for subvarioations
      responseData?.data?.data?.map(
        (item: any) =>
          item?.subVariations?.map((sub: any) => {
            selectedVariations.map((single: any) => {
              if (
                item.slug === single.variation &&
                sub.slug === single.subVariations
              ) {
                allSelectedVariations.push({
                  name: item?.name,
                  slug: item?.slug,
                  subVariations: [
                    {
                      name: sub?.name,
                      slug: sub?.slug,
                      qty: single?.variationQty,
                    },
                  ],
                });
              }
            });
          })
      );
      payload = { ...payload, variations: allSelectedVariations };
    }
    // API call
    try {
      const res: any = await updateDemandProductRequest(payload)?.unwrap();
      toast.success(res?.message);
      // to update in table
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
          {/* {type} {title} */}
          Edit On Demand Product Request
        </Title>
        <ActionIcon variant="text" onClick={() => closeModal()}>
          <PiXBold className="h-5 w-5" />
        </ActionIcon>
      </div>

      <Form<FormInputType>
        onSubmit={onSubmit}
        resetValues={reset}
        validationSchema={validationSchema}
        useFormProps={{
          defaultValues: {
            title: selectedProduct?.title,
            referenceLink: selectedProduct?.referrenceLink,
            productType: selectedProduct?.productType,
            qty: selectedProduct?.qty?.toString(),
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
                error={errors.title?.message}
              />
              <Input
                label={`Reference Link`}
                placeholder={`Enter your Reference Link...`}
                labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                {...register('referenceLink')}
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
                  />
                )}
              />
              {selectedTypeOption === 'fixed' && (
                <div>
                  <Input
                    label={`Quantity`}
                    placeholder={``}
                    labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                    {...register('qty')}
                    type="number"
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
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[30%]">
                        <Controller
                          control={control}
                          name="variation"
                          render={({ field: { value, onChange } }) => (
                            <Select
                              label="Variations"
                              labelClassName="text-gray-900"
                              dropdownClassName="p-2 gap-1 grid"
                              value={item?.variation}
                              onChange={(e: any) => {
                                const selected = variationOptions?.find(
                                  (c: any) => c?.slug === e
                                );
                                onChangeVariationHandler(
                                  'variation',
                                  index,
                                  selected
                                );
                                onChange(e);
                              }}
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
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[30%]">
                        <Controller
                          control={control}
                          name="subVariations"
                          render={({ field: { value, onChange } }) => (
                            <Select
                              label="Sub Variations"
                              labelClassName="text-gray-900"
                              dropdownClassName="p-2 gap-1 grid"
                              value={item.subVariations}
                              onChange={(e) => {
                                onChange(e);
                                onChangeVariationHandler(
                                  'subVariations',
                                  index,
                                  e
                                );
                              }}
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
                      <div className="mb-[5px] w-full lg:mb-[0px] lg:w-[30%]">
                        <Input
                          label={`Quantity`}
                          placeholder={``}
                          value={item.variationQty}
                          labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                          onChange={(e) => {
                            onChangeVariationHandler(
                              'variationQty',
                              index,
                              e.target.value
                            );
                          }}
                        />
                      </div>
                      <div className="h-full w-[5%]  pt-3">
                        <ActionIcon
                          size="sm"
                          variant="outline"
                          onClick={() => deleteVariationHandler(index, item)}
                        >
                          <TrashIcon className="h-4 w-4" />
                        </ActionIcon>
                      </div>
                    </div>
                  ))}
                  {variationValidation !== '' && (
                    <div className="mt-0.5 text-xs text-red">
                      {variationValidation}
                    </div>
                  )}
                  <Button
                    className="mt-2 w-full capitalize"
                    onClick={() => addNewVariationHandler()}
                  >
                    Add New Variation
                  </Button>
                </div>
              )}
              <Controller
                control={control}
                name={'message'}
                render={({ field: { onChange, value } }) => (
                  <QuillEditor
                    value={value}
                    onChange={onChange}
                    label={`Message`}
                    error={
                      errors.message?.message === 'Required'
                        ? 'Message is required'
                        : ''
                    }
                    className="[&>.ql-container_.ql-editor]:min-h-[100px]"
                    labelClassName="font-medium text-gray-900 dark:text-white capitalize"
                  />
                )}
              />
              <div className="col-span-full mt-2 flex items-center justify-end">
                <Button
                  type="submit"
                  className="capitalize"
                  isLoading={isLoading}
                >
                  {type} {title}
                </Button>
              </div>
            </>
          );
        }}
      </Form>
    </div>
  );
}
