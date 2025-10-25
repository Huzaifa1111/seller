'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Element } from 'react-scroll';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider, SubmitHandler } from 'react-hook-form';
import cn from '@/utils/class-names';
import { Text } from '@/components/ui/text';
// import FormNav, {
//   formParts,
// } from '@/app/products/product/create-edit/form-nav';
// import ProductSummary from '@/app/products/product/create-edit/product-summary';
// import {
//   defaultValues,
//   handlePayloadFormat,
//   handleSetFormData,
//   handleSetProductData,
// } from '@/app/products/product/create-edit/form-utils';
// import ProductMedia from '@/app/products/product/create-edit/product-media';
// import PricingInventory from '@/app/products/product/create-edit/pricing-inventory';
// import ProductVariants from '@/app/products/product/create-edit/product-variants';
// import ProductTaxonomies from '@/app/products/product/create-edit/product-tags';

import FormFooter from '@/components/form-footer';
import {
  CreateProductInput,
  productFormSchema,
} from '@/utils/validators/create-product.schema';
import { useLayout } from '@/hooks/use-layout';
import { LAYOUT_OPTIONS } from '@/config/enums';
import ProductCategories from './product-categories';
import {
  useCreateProductMutation,
  useGetProductsCreationQuery,
  useUpdateProductMutation,
} from '@/services/products';
import { useRouter } from 'next/navigation';
import { sellerRoutes } from '@/config/routes';
import { useEffect } from 'react';
import { z } from 'zod';
import {
  defaultValues,
  handlePayloadFormat,
  handleSetFormData,
  handleSetProductData,
} from './form-utils';
import ProductSummary from './product-summary';
import FormNav, { formParts } from './form-nav';
import PricingInventory from './pricing-inventory';
import ProductMedia from './product-media';
import ProductVariants from './product-variants';
import EditProductVariants from './edit-product-variants';
import ProductTags from './product-tags';

interface IndexProps {
  slug?: string;
  className?: string;
  product?: CreateProductInput;
}

export default function CreateEditProduct({
  slug,
  product,
  className,
}: IndexProps) {
  const { layout } = useLayout();
  const methods = useForm<CreateProductInput>({
    resolver: zodResolver(slug ? z?.object({}) : productFormSchema),
    defaultValues: defaultValues(product),
  });

  const [selectedVariations, setSelectedVariations] = useState(
    product?.variations
  );
  const selectedType = methods?.watch('type');

  const { push } = useRouter();
  const { data } = useGetProductsCreationQuery({});


  const [createProduct, result] = useCreateProductMutation();
  const [updateProduct, { isLoading: isUpdateLoading }] =
    useUpdateProductMutation();

  const brandsDropdownList = data?.data?.brands ?? [];
  const categoriesDropdownList = data?.data?.categories ?? [];
  const variationsDropdownList = data?.data?.variations ?? [];

  const editVariationsPayloadHandler = () => {
    let variations: any = [];
    selectedVariations?.map((item) => {
      variations?.push({
        name: item,
      });
    });
    return variations;
  };

  const variationValidation = () => {
    let validation = false;
    editVariationsPayloadHandler()?.map((item: any) => {
      if (
        item?.name?.name === '' ||
        item?.name?.selectedSubVariations?.name === '' ||
        item?.name?.selectedSubVariations?.price === '' ||
        // item?.name?.selectedSubVariations?.salePrice === '' ||
        item?.name?.selectedSubVariations?.stock === ''
      ) {
        validation = true;
      }
    });
    return validation;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  };

  const onSubmit: SubmitHandler<CreateProductInput> = async () => {
    const data: any = methods?.getValues();
    // if error for edit to check validations for variations
    if (slug && variationValidation() === true) {
      toast.error(<Text as="b">please complete the variations options</Text>);
      return;
    }

    const payload: any =
      slug && slug !== undefined
        ? handlePayloadFormat({
            ...data,
            _id: slug,
            variations: editVariationsPayloadHandler(),
          })
        : handlePayloadFormat({ ...data, _id: slug });
    const formData = handleSetFormData(payload);
    try {
      if (slug) {
        await updateProduct(formData)?.unwrap();
      } else await createProduct(formData)?.unwrap();
      toast.success(
        <Text as="b">Product successfully {slug ? 'updated' : 'created'}</Text>
      );
      push(sellerRoutes?.myProducts);
    } catch (error: any) {
      toast.error(<Text as="b">{error?.data?.message}</Text>);
    }
  };

  const MAP_STEP_TO_COMPONENT = {
    [formParts.summary]: (
      <ProductSummary
        brandsDropdownList={brandsDropdownList}
        className="pt-7 @2xl:pt-9 @3xl:pt-11"
      />
    ),
    [formParts.pricingInventory]: (
      <PricingInventory className="pt-7 @2xl:pt-9 @3xl:pt-11" />
    ),
    [formParts.media]: (
      <ProductMedia
        className="pt-7 @2xl:pt-9 @3xl:pt-11"
        featuredImage={product?.featuredImage}
        imagesGallery={product?.imagesGallery}
      />
    ),
    [formParts.productCategories]: (
      <ProductCategories
        categoriesDropdownList={categoriesDropdownList}
        className="pt-7 @2xl:pt-9 @3xl:pt-11"
      />
    ),
    [formParts.variantOptions]:
      selectedType === 'variable' ? (
        slug ? (
          // Edit
          <EditProductVariants
            setSelectedVariations={setSelectedVariations}
            selectedVariations={selectedVariations}
            variationsDropdownList={variationsDropdownList}
            className="pt-7 @2xl:pt-9 @3xl:pt-11"
          />
        ) : (
          // Create
          <ProductVariants
            variationsDropdownList={variationsDropdownList}
            className="pt-7 @2xl:pt-9 @3xl:pt-11"
          />
        )
      ) : null,
    [formParts.tagsAndCategory]: (
      <ProductTags className="pt-7 @2xl:pt-9 @3xl:pt-11" />
    ),
  };
  const handleCancelBtn = () => {
    push(sellerRoutes?.myProducts);
  };

  useEffect(() => {
    if (product) {
      handleSetProductData(methods, product);
    }
  }, [methods, product]);

  return (
    <div className="@container">
      <FormNav
        className={cn(layout === LAYOUT_OPTIONS.BERYLLIUM && '2xl:top-[72px]')}
      />
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className={cn('[&_label.block>span]:font-medium', className)}
        >
          <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
            {Object?.entries(MAP_STEP_TO_COMPONENT)?.map(
              ([key, Component]) =>
                Component && (
                  <Element
                    key={key}
                    name={formParts[key as keyof typeof formParts]}
                  >
                    {Component}
                  </Element>
                )
            )}
          </div>

          <FormFooter
            handleAltBtn={handleCancelBtn}
            altBtnText="Cancel"
            isLoading={slug ? isUpdateLoading : result?.isLoading}
            submitBtnText={slug ? 'Update Product' : 'Create Product'}
          />
        </form>
      </FormProvider>
    </div>
  );
}
