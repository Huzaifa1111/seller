import Image from 'next/image';

export default function ProductDetailsGallery({ data }: any) {
  const allImages = data?.imagesGallery?.concat([data?.featuredImage]);
  return (
    <div className="">
      {/* sm screens */}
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
      {/* md screens */}
      <div className="hidden md:block ">
        <div className="relative border-r border-t border-l border-[#eee]">
          <Image
            fill
            priority
            src={
              data?.featuredImage
                ? data?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            // placeholder={"blur"}
            blurDataURL={
              data?.featuredImage
                ? data?.featuredImage
                : '/placeholder-images-image_large.webp'
            }
            alt={'Product Gallery'}
            sizes=""
            className="!relative w-full !h-[400px] object-contain"
          />
        </div>
        <div className="mb-2 grid grid-cols-3 gap-3 @md:gap-4 @xl:gap-5 @2xl:gap-7  border-t border-b border-l border-r  border-[#eee]">
          {data?.imagesGallery?.length !== 0 &&
            data?.imagesGallery?.map((image: any, idx: any) => (
              <div
                key={`product-gallery-${idx}`}
                className="relative mx-auto w-full overflow-hidden rounded @xl:rounded-md border-r  border-[#eee]"
              >
                <Image
                  // fill
                  width={200}
                  height={200}
                  priority
                  src={image}
                  placeholder="blur"
                  blurDataURL={image}
                  alt={'Product Gallery'}
                  sizes="(max-width: 768px) 100vw"
                  className="!h-[200px] object-contain"
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
