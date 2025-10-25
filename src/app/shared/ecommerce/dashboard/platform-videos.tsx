'use client';

import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import WidgetCard from '@/components/cards/widget-card';
import Image from 'next/image';
import ReactPlayer from 'react-player/lazy';
import cn from '@/utils/class-names';
import { useModal } from '@/app/shared/modal-views/use-modal';
import VideoModal from './video-modal';
import { PiVideoCameraFill, PiPlayBold } from 'react-icons/pi';

export default function ProfitWidget({ className }: { className?: string }) {
  const { openModal } = useModal();

  const showVideos = false;

  const topProducts = [
    {
      id: 1,
      thumbnail: 'https://youtu.be/5oH9Nr3bKfw',
      title: 'How to create your own product and sell',
      description:
        'watch video here to know how you can create and sell products on naxi.ae',
    },
    {
      id: 2,
      thumbnail: 'https://youtu.be/5oH9Nr3bKfw',
      title: 'How to upload your orders in bulk',
      description:
        'In this video you will be able to know how to upload orders of your different customer in bulk',
    },
    {
      id: 3,
      thumbnail: 'https://youtu.be/5oH9Nr3bKfw',
      title: 'Free vs Premium Products',
      description:
        'Find out what are our premium products and how it can boost your selling',
    },
  ];

  const openModalHandler = (link?: string) => {
    openModal({
      view: <VideoModal videoLink={link} />,
      customSize: '600px',
    });
  };

  return (
    <WidgetCard
      title={''}
      description={'Platform Videos'}
      titleClassName="text-gray-500 font-normal font-inter !text-sm"
      descriptionClassName="text-lg font-semibold sm:text-xl 3xl:text-2xl text-gray-900 font-lexend mt-1"
      action={
        !showVideos ? (
          false
        ) : (
          <Button variant="outline" size="sm" className="text-sm">
            View All
          </Button>
        )
      }
      headerClassName="mb-6"
      className={cn('flex flex-col', className)}
    >
      <div className="flex h-full items-center">
        {!showVideos ? (
          <div className="flex h-full w-full items-center justify-center">
            <Image
              fill
              priority
              src={'/noData.png'}
              blurDataURL={'/noData.png'}
              alt={'no Data'}
              sizes=""
              className="!relative !h-[200px] !w-[200px]"
            />
          </div>
        ) : (
          <div className="custom-scrollbar -me-2 mt-[18px] grid max-h-[380px] gap-4 overflow-y-auto @sm:gap-5">
            {topProducts.map((product) => (
              <div
                key={product?.title + product?.id}
                className="flex cursor-pointer items-start pe-2"
                onClick={() => openModalHandler(product?.thumbnail)}
              >
                <div className="relative me-3 h-11 w-11 shrink-0  overflow-hidden rounded bg-gray-100 @sm:h-12 @sm:w-12 @md:h-28 @md:w-32">
                  <div className="absolute z-20 flex h-full w-full items-center justify-center">
                    <PiPlayBold className="h-10 w-10 rounded-full border bg-black p-2 text-white" />
                  </div>
                  <ReactPlayer url={product?.thumbnail} controls width="100%" />
                </div>
                <div className="flex w-full items-start justify-between">
                  <div>
                    <Text className="font-lexend text-sm font-medium text-gray-900 dark:text-gray-700">
                      {product?.title}
                    </Text>
                    <Text className="h-20 overflow-hidden text-ellipsis text-gray-500">
                      {product?.description}
                    </Text>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </WidgetCard>
  );
}
