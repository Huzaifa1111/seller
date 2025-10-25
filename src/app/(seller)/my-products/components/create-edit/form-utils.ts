import { CreateProductInput } from '@/utils/validators/create-product.schema';
import isEmpty from 'lodash/isEmpty';

export function defaultValues(product?: CreateProductInput) {
  return {
    title: product?.title ?? '',
    description: product?.description ?? '',
    categories: isEmpty(product?.categories) ? [] : product?.categories,
    sku: product?.sku ?? '',
    isPremium: product?.isPremium ?? false,
    featuredImage: product?.featuredImage ?? undefined,
    imagesGallery: product?.imagesGallery ?? [],
    type: product?.type ?? '',
    stock: product?.stock ?? undefined,
    price: product?.price ?? undefined,
    salePrice: product?.salePrice ?? undefined,
    variations: isEmpty(product?.variations) ? [] : product?.variations,
    brand: product?.brand ?? undefined,
    tags: product?.tags ?? undefined,
    status: product?.status ?? '0',
  };
}

// Type option
export const typeOption = [
  {
    value: 'fixed',
    name: 'fixed',
  },
  {
    value: 'variable',
    name: 'variable',
  },
];

export const handlePayloadFormat = (data: any) => {
  const payload: any = {};
  data?._id && (payload._id = data?._id ?? '');
  data?.title && (payload.title = data?.title ?? '');
  data?.sku && (payload.sku = data?.sku ?? '');
  data?.type && (payload.type = data?.type ?? '');
  !!data?.brand &&
    (payload.brand = {
      _id: data?.brand?._id,
      name: data?.brand?.name,
      slug: data?.brand?.slug,
      isActive: data?.brand?.isActive,
    });
  data?.description && (payload.description = data?.description);

  data?.price && (payload.price = Number(data?.price));
  data?.salePrice && (payload.salePrice = Number(data?.salePrice));
  data?.stock && (payload.stock = Number(data?.stock));
  data?.status && (payload.status = Number(data?.status));
  data?.isPremium && (payload.isPremium = data?.isPremium ?? false);

  !!data?.featuredImage?.length &&
    (payload.featuredImage = data?.featuredImage[0]);
  !!data?.imagesGallery?.length &&
    (payload.imagesGallery = data?.imagesGallery ?? []);

  //categories payload setup
  !!data?.categories?.length &&
    data?.categories?.map?.(({ name: category = {} }: any) => {
      delete category?.subCategories;
      const data = {
        _id: category?._id,
        name: category?.name,
        slug: category?.slug,
        isActive: category?.isActive,
        subCategories: category?.selectedSubCategory
          ? [category?.selectedSubCategory]
          : [],
      };
      category?._id &&
        (payload.categories = [...(payload?.categories ?? []), data]);
      return data;
    });

  //variation payload setup
  !!data?.variations?.length &&
    data?.variations?.map?.(({ name: variation = {} }: any) => {
      delete variation?.subVariations;
      const data = {
        _id: variation?._id,
        name: variation?.name,
        slug: variation?.slug,
        isActive: variation?.isActive,
        subVariations: variation?.selectedSubVariations
          ? [variation?.selectedSubVariations]
          : [],
      };
      variation?._id &&
        (payload.variations = [...(payload?.variations ?? []), data]);
      return data;
    });

  data?.tags &&
    (payload.tags = [
      ...(Array.isArray(data?.tags) ? data?.tags : [data?.tags]),
    ]);
  return payload;
};

export const handleSetProductData = (methods: any, product: any) => {
  methods?.setValue('title', product?.title);
  methods?.setValue('sku', product?.sku);
  methods?.setValue('type', product?.type);
  methods?.setValue('brand', product?.brand);
  methods?.setValue('description', product?.description);
  methods?.setValue('price', product?.price);
  methods?.setValue('salePrice', product?.salePrice);
  methods?.setValue('stock', product?.stock);
  methods?.setValue('status', `${product?.status}`);
  methods?.setValue('isPremium', product?.isPremium);
  methods?.setValue(
    'categories',
    product?.categories?.map?.((category: any) => ({
      name: {
        ...category,
        selectedSubCategory: category?.subCategories?.[0],
      },
    }))
  );
  methods?.setValue(
    'variations',
    product?.variations?.map?.((variation: any) => ({
      name: {
        ...variation,
        selectedSubVariations: variation?.subVariations?.[0],
      },
    }))
  );
  methods?.setValue('tags', product?.tags);
};

export const handleSetFormData = (payload: any) => {
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]: [string, any]) => {
    if (Array.isArray(value)) {
      value.forEach((item: any, index: number) => {
        if (['tags', 'imagesGallery']?.includes(key)) {
          formData.append(key, item);
        } else {
          Object.entries(item).forEach(
            ([itemKey, itemValue]: [string, any]) => {
              if (Array.isArray(itemValue)) {
                itemValue.forEach((subItem: any, subIndex: number) => {
                  subItem &&
                    Object.entries(subItem)?.map(
                      ([subItemKey, subItemValue]: any) => {
                        formData.append(
                          `${key}[${index}][${itemKey}][${subIndex}][${subItemKey}]`,
                          subItemValue
                        );
                      }
                    );
                });
              } else {
                formData.append(`${key}[${index}][${itemKey}]`, itemValue);
              }
            }
          );
        }
      });
    } else {
      if (value instanceof Object && key !== 'featuredImage') {
        Object.entries(value)?.map(([brandKey, brandValue]: any) => {
          formData.append(`${key}[${brandKey}]`, brandValue);
        });
        return;
      }
      formData.append(key, value);
    }
  });
  return formData;
};
