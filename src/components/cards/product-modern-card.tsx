'use client';
import Link from 'next/link';
import Image from 'next/image';
import { routes } from '@/config/routes';
import { Title, Text } from '@/components/ui/text';
import WishlistButton from '@/components/wishlist-button';
import { generateSlug } from '@/utils/generate-slug';
import ColorSwatch from '@/utils/color-swatch';
import cn from '@/utils/class-names';
import { Product } from '@/types';
import { toCurrency } from '@/utils/to-currency';

interface ProductProps {
  product: Product;
  className?: string;
}

export default function ProductModernCard({ product, className }: any) {
  return (
    <div className={cn(className)}>
      <div className="relative ">
        <div className="relative flex items-center justify-center relative mx-auto w-full overflow-hidden rounded-t-lg ">
          <div className="absolute left-0 top-0 flex h-full w-full flex-col justify-between bg-gray-900/30 p-5 opacity-0 duration-200 group-hover:opacity-100 dark:bg-gray-100/50"></div>
          <Image
            alt={product?.title}
            src={product?.featuredImage}
            fill
            priority
            quality={90}
            placeholder="blur"
            sizes="(max-width: 768px) 100vw"
            blurDataURL={product?.featuredImage}
            className="!w-full object-contain h-full !relative"
          />
        </div>
        {/* <WishlistButton className="absolute end-3 top-3" /> */}
      </div>

      <div className="rounded-b-lg bg-[#f2f2f2] px-5 py-4">
        <Link
          href={`/products/${product?._id}`}
          className="flex w-full justify-between"
        >
          <Title
            as="h6"
            className="mb-1 truncate font-semibold !text-white hover:text-primary"
          >
            {product?.title}
          </Title>
          <div className=" flex items-center font-semibold !text-white">
            {parseInt(product?.salePrice) === 0 ? (
              '$ ' + product?.price
            ) : (
              <>
                <del className="pe-1.5 text-[13px] font-normal !text-white ">
                  $ {product?.price}
                </del>
                $ {product?.salePrice}
              </>
            )}
          </div>
        </Link>

        <Text as="p" className="truncate py-2  !text-white">
          {product?.description}
        </Text>

        {/* {colors?.length ? <ColorSwatch colors={product?.colors} /> : null} */}
      </div>
    </div>
  );
}
