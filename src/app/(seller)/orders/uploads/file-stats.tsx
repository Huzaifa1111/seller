'use client';

import cn from '@/utils/class-names';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';
import ImageIcon from '@/components/icons/image-solid';
import { useScrollableSlider } from '@/hooks/use-scrollable-slider';
import { PiCaretLeftBold, PiCaretRightBold } from 'react-icons/pi';
import MetricCard from '@/components/cards/metric-card';
import CircleProgressBar from '@/components/charts/circle-progressbar';
import { MdFileUpload, MdFileUploadOff } from 'react-icons/md';
import { HiOutlineCheckBadge } from 'react-icons/hi2';
import { useGetFilesStatsQuery } from '@/services/order';

type FileStatsType = {
  className?: string;
  fileStats?: any;
};

// @md:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4 @7xl:grid-cols-5
export default function FileStats({ className }: FileStatsType) {
  const {
    sliderEl,
    sliderPrevBtn,
    sliderNextBtn,
    scrollToTheRight,
    scrollToTheLeft,
  } = useScrollableSlider();
  // API call to get stats lists records
  const {
    data: fileStats,
    isLoading: isfileStatsDataLoading,
    isError: isfileStatsError,
  } = useGetFilesStatsQuery({});
  // iconHandler
  const iconHandler = (item: any) => {
    if (item._id === 'total') {
      return <MdFileUpload className="h-12 w-10" />;
    }
    if (item._id === 'pending') {
      return <ImageIcon className="h-10 w-10" />;
    }
    if (item._id === 'accepted' || item._id === 'completed') {
      return <HiOutlineCheckBadge className="h-10 w-10" />;
    }
    if (item._id === 'partial_completed') {
      return <HiOutlineCheckBadge className="h-10 w-10" />;
    }
    if (item._id === 'rejected') {
      return <MdFileUploadOff className="h-10 w-10" />;
    }
  };

  // iconHandler
  const titleHandler = (item: any) => {
    if (item._id === 'total') {
      return 'Total Files Uploaded';
    }
    if (item._id === 'pending') {
      return 'Files Pending';
    }
    if (item._id === 'accepted') {
      return 'Files Accepted';
    }
    if (item._id === 'completed') {
      return 'Files Completed';
    }
    if (item._id === 'rejected') {
      return 'Files Rejected';
    }
    if (item._id === 'partial_completed') {
      return 'Partial Completed';
    }
  };

  // iconHandler 2
  const colorHandler: any = (item: any) => {
    if (item._id === 'total') {
      return '#4c5c75';
    }
    if (item._id === 'pending') {
      return '#f3962d';
    }
    if (
      item._id === 'accepted' ||
      item._id === 'completed' ||
      item._id === 'partial_completed'
    ) {
      return '#6d98ff';
    }
    if (item._id === 'rejected') {
      return '#fbc13b';
    }
  };

  return (
    <div
      className={cn(
        'relative flex w-auto items-center overflow-hidden',
        className
      )}
    >
      <Button
        title="Prev"
        variant="text"
        ref={sliderPrevBtn}
        onClick={() => scrollToTheLeft()}
        className="!absolute left-0 top-0 z-10 !h-full w-8 !justify-start rounded-none bg-gradient-to-r from-white via-white to-transparent px-0  text-gray-500 hover:text-black dark:from-gray-50/80 dark:via-gray-50/80 3xl:hidden"
      >
        <PiCaretLeftBold className="h-5 w-5" />
      </Button>
      <div className="w-full overflow-hidden">
        <div
          ref={sliderEl}
          className="custom-scrollbar-x grid grid-flow-col gap-5 overflow-x-auto scroll-smooth"
        >
          {fileStats?.data?.map((stat: any) => {
            return (
              <MetricCard
                key={stat.id}
                title=""
                metric=""
                className="min-w-[292px] max-w-full flex-row-reverse"
              >
                <div className="flex items-center justify-start gap-5">
                  <div className="w-14">
                    <CircleProgressBar
                      percentage={stat.count}
                      size={80}
                      stroke="#D7E3FE"
                      strokeWidth={5}
                      progressColor={colorHandler(stat)}
                      useParentResponsive={true}
                      label={iconHandler(stat)}
                      strokeClassName="dark:stroke-gray-300"
                    />
                  </div>
                  <div className="">
                    <Text className="mb-1 text-sm font-medium text-gray-500">
                      {titleHandler(stat)}
                    </Text>
                    <Title
                      as="h4"
                      className="mb-1 text-xl font-semibold text-gray-900"
                    >
                      {stat.count}
                      <span className="inline-block text-sm font-normal text-gray-500">
                        &nbsp;
                      </span>
                    </Title>
                  </div>
                </div>
              </MetricCard>
            );
          })}
        </div>
      </div>
      <Button
        title="Next"
        variant="text"
        ref={sliderNextBtn}
        onClick={() => scrollToTheRight()}
        className="!absolute right-0 top-0 z-10 !h-full w-8 !justify-end rounded-none bg-gradient-to-l from-white via-white to-transparent px-0  text-gray-500 hover:text-black dark:from-gray-50/80 dark:via-gray-50/80 3xl:hidden"
      >
        <PiCaretRightBold className="h-5 w-5" />
      </Button>
    </div>
  );
}
