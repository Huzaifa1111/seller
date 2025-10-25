'use client';

import Image from 'next/image';
import { Title, Text } from '@/components/ui/text';
import cn from '@/utils/class-names';
import { calculatePercentage } from '@/utils/calculate-percentage';
import Link from 'next/link';

interface ProductProps {
  product: any;
  className?: string;
}

export default function ProductClassicCard({
  product,
  className,
}: ProductProps) {
  return (
    <Link
      href={`/products/${product?.slug}`}
      className={cn('pb-0.5', className)}
    >
      <div className="relative">
        <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-lg border bg-gray-100">
          <Image
            alt="ui/ux review check"
            src={
              product?.featuredImage &&
                product?.featuredImage !== undefined &&
                product?.featuredImage !== 'undefined'
                ? product?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            fill
            priority
            quality={90}
            placeholder="blur"
            sizes="(max-width: 768px) 100vw"
            blurDataURL={
              product?.featuredImage &&
                product?.featuredImage !== undefined &&
                product?.featuredImage !== 'undefined'
                ? product?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            className="h-full w-full object-cover"
          />
        </div>
        {parseInt(product?.salePrice) > 0 ? (
          <Text
            as="span"
            className="absolute start-5 top-5 rounded-lg border border-[red] bg-[red] text-[#fff] px-2.5 py-1.5 text-xs font-semibold shadow dark:bg-gray-200 dark:text-gray-700"
          >
            {calculatePercentage(product?.salePrice, product?.price)}% OFF
          </Text>
        ) : null}
      </div>

      <div className="pt-3">
        <Title as="h6" className="mb-1 truncate font-inter font-semibold">
          {product?.title}
        </Title>

        <Text as="p" className="truncate">
          {product?.categories[0]?.name}
        </Text>
        <div className="mt-2 flex items-center font-semibold text-gray-900">
          {(parseInt(product?.salePrice) === 0 || !product?.salePrice) ? (
            product?.price + ' ' + product?.currency
          ) : (
            <>
              {product?.salePrice}   {product?.currency}
              <del className="pl-1.5 ">
                {product?.price}  {product?.currency}
              </del>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
