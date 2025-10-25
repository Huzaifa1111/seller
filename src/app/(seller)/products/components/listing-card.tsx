// import Image from 'next/image';
import { Title, Text } from '@/components/ui/text';
import cn from '@/utils/class-names';
import Link from 'next/link';
import { calculatePercentage } from '@/utils/calculate-percentage';

type ListingCardProps = {
  product: any;
  className?: string;
  title?: React.ReactNode;
};

export default function ListingCard({
  product,
  className,
  title = ``,
}: ListingCardProps) {
  return (
    <Link
      href={`/products/${product?.slug}`}
      className={cn(
        `${className}  relative h-full rounded-xl border-l border-r border-t border-[#eee] shadow hover:shadow-lg`
      )}
    >
      {parseInt(product?.salePrice) > 0 && (
        <div className="absolute right-[16px] top-[16px] z-[20]">
          <button className="rounded-r-e relative z-[20] bg-[red] px-3 py-1 text-[9px] font-semibold !text-white shadow-lg">
            {calculatePercentage(product?.salePrice, product?.price)}% OFF
          </button>
        </div>
      )}
      <div className="bg-blue-gray-500 relative mx-4 mt-4 flex justify-center overflow-hidden rounded-xl bg-clip-border text-white">
        <img
          src={
            product?.featuredImage &&
              product?.featuredImage !== undefined &&
              product?.featuredImage !== 'undefined'
              ? product?.featuredImage
              : '/placeholder-images-image_large.webp'
          }
          className="h-[240px]"
          alt="ui/ux review check"
        />
        <div className="to-bg-black-10 absolute inset-0 h-full w-full bg-gradient-to-tr from-transparent via-transparent to-black/60"></div>
      </div>
      <div className="bg-[#eee] p-6">
        <div className="mb-3 flex items-center justify-between">
          <Title
            as="h5"
            className="text-blue-gray-900 block max-w-[calc(100%-120px)] truncate font-sans text-[16px] font-medium leading-snug tracking-normal antialiased"
          >
            {product?.title}
          </Title>
          <p className="text-blue-gray-900 flex items-center gap-1.5 font-sans text-base font-normal leading-relaxed antialiased">
            {parseInt(product?.stock) !== 0 ? (
              <p className="text-black">
                <span className="font-semibold">Stock ({product?.stock})</span>
              </p>
            ) : (
              <span className="text-[13px] font-medium text-[red]">
                Out of Stock
              </span>
            )}
          </p>
        </div>
        <div className=" flex items-center justify-between">
          <h5 className="text-blue-gray-900 text-md block truncate font-sans font-medium leading-snug tracking-normal antialiased">
            Category: {product?.categories[0]?.name}
          </h5>
        </div>
        <p className="mt-3 block w-full truncate font-sans text-base font-light leading-relaxed text-gray-700 antialiased">
          {/* {product.price} */}
          <span className="text-blue-gray-900 text-md block font-sans font-medium leading-snug tracking-normal antialiased">
            {product?.type === 'variable' ? 'Starting From:' : 'Price:'}{' '}
            {(parseInt(product?.salePrice) === 0 || !product?.salePrice) ? (
              product?.price + ' ' + product?.currency
            ) : (
              <>
                {product?.salePrice}  {product?.currency}
                <del className="pl-1.5 ">
                  {product?.price}   {product?.currency}
                </del>
              </>
            )}
          </span>{' '}
        </p>
      </div>
    </Link>
  );
}
