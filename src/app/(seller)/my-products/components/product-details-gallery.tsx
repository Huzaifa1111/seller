import Image from 'next/image';

export default function ProductDetailsGallery({ data }: any) {
  const allImages = data?.imagesGallery?.concat([data?.featuredImage]);
  return (
    <div className="">
      <div className="block md:hidden">
        <div className="mb-3 grid grid-cols-2 gap-3 @md:gap-4 @xl:gap-5 @2xl:gap-7">
          {allImages?.length !== 0 &&
            allImages?.map((image: any, idx: any) => (
              <div
                key={`product-gallery-${idx}`}
                className="relative mx-auto aspect-[4/4.65] w-full overflow-hidden rounded bg-gray-100 @xl:rounded-md"
              >
                <Image
                  fill
                  priority
                  src={image}
                  placeholder="blur"
                  blurDataURL={image}
                  alt={'Product Gallery'}
                  sizes="(max-width: 768px) 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
        </div>
      </div>
      <div className="hidden md:block">
        <div className="relative">
          <Image
            fill
            priority
            src={
              data?.featuredImage
                ? data?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            blurDataURL={
              data?.featuredImage
                ? data?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            alt={'Product Gallery'}
            sizes=""
            className="!relative !h-[400px] w-full"
          />
        </div>
        <div className="my-2 grid grid-cols-3 gap-3 @md:gap-4 @xl:gap-5 @2xl:gap-7">
          {data?.imagesGallery?.length !== 0 &&
            data?.imagesGallery?.map((image: any, idx: any) => (
              <div
                key={`product-gallery-${idx}`}
                className="relative mx-auto w-full overflow-hidden rounded @xl:rounded-md"
              >
                <Image
                  width={200}
                  height={200}
                  priority
                  src={image}
                  placeholder="blur"
                  blurDataURL={image}
                  alt={'Product Gallery'}
                  sizes="(max-width: 768px) 100vw"
                  className="!h-[200px] !w-full"
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
