'use client';

import MetricCard from '@/components/cards/metric-card';
import { Title, Text } from '@/components/ui/text';
import cn from '@/utils/class-names';
import { useMemo } from 'react';
import {
  PiGiftDuotone,
  PiBankDuotone,
  PiChartPieSliceDuotone,
  PiMoney,
} from 'react-icons/pi';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';

const orderData = [
  {
    day: 'Sunday',
    sale: 4000,
    cost: 2400,
  },
  {
    day: 'Monday',
    sale: 3000,
    cost: 1398,
  },
  {
    day: 'Tuesday',
    sale: 2000,
    cost: 9800,
  },
  {
    day: 'Wednesday',
    sale: 2780,
    cost: 3908,
  },
  {
    day: 'Thursday',
    sale: 1890,
    cost: 4800,
  },
  {
    day: 'Friday',
    sale: 2390,
    cost: 3800,
  },
  {
    day: 'Saturday',
    sale: 3490,
    cost: 4300,
  },
];

const salesData = [
  {
    day: 'Sunday',
    sale: 2000,
    cost: 2400,
  },
  {
    day: 'Monday',
    sale: 3000,
    cost: 1398,
  },
  {
    day: 'Tuesday',
    sale: 2000,
    cost: 9800,
  },
  {
    day: 'Wednesday',
    sale: 2780,
    cost: 3908,
  },
  {
    day: 'Thursday',
    sale: 1890,
    cost: 4800,
  },
  {
    day: 'Friday',
    sale: 2390,
    cost: 3800,
  },
  {
    day: 'Saturday',
    sale: 3490,
    cost: 4300,
  },
];

const revenueData = [
  {
    day: 'Sunday',
    sale: 2000,
    cost: 2400,
  },
  {
    day: 'Monday',
    sale: 2800,
    cost: 1398,
  },
  {
    day: 'Tuesday',
    sale: 3500,
    cost: 9800,
  },
  {
    day: 'Wednesday',
    sale: 2780,
    cost: 3908,
  },
  {
    day: 'Thursday',
    sale: 1890,
    cost: 4800,
  },
  {
    day: 'Friday',
    sale: 2390,
    cost: 3800,
  },
  {
    day: 'Saturday',
    sale: 3490,
    cost: 4300,
  },
];

// color handler handler
const chartColorHandler = (value: string) => {
  switch (value) {
    case 'completed':
      return '#3872FA';
    case 'pending':
      return '#10b981';
    case 'all':
      return '#7928ca';
    default:
      return '';
  }
};

// icon handler
const chartIconHandler = (value: string) => {
  switch (value) {
    case 'completed':
      return <PiMoney className="h-6 w-6" />;
    case 'pending':
      return <PiMoney className="h-6 w-6" />;
    case 'all':
      return <PiMoney className="h-6 w-6" />;
    default:
      return '';
  }
};

// title handler
const charTitleTHandler = (value: string) => {
  switch (value) {
    case 'completed':
      return 'Completed';
    case 'pending':
      return 'Pending';
    case 'all':
      return 'All';
    default:
      return '';
  }
};

// title handler
const charContentTHandler = (value: string) => {
  switch (value) {
    case 'completed':
      return 'All Completed Orders';
    case 'pending':
      return 'All Pending Orders';
    case 'all':
      return 'All Orders';
    case 'processing':
      return 'Processing Orders';
    case 'cancelled':
      return 'Cancelled Orders';
    case 'refunded':
      return 'Refunded Orders';
    default:
      return '';
  }
};

export default function StatCards({
  className,
  earningsInfo,
}: {
  className?: string;
  earningsInfo?: any;
}) {
  const cardsInfo = useMemo(() => {
    let data: any = [];
    earningsInfo?.map(
      (item: any) =>
        data?.push({
          id: item?._id,
          icon: chartIconHandler(item?._id),
          title: charTitleTHandler(item?._id),
          description: charContentTHandler(item?._id),
          metric: item?.sum,
          increased: false,
          decreased: false,
          percentage: '',
          style: `text-[${chartColorHandler(item?._id)}]`,
          fill: chartColorHandler(item?._id),
          chart: orderData,
        })
    );
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earningsInfo]);



  return (
    <div
      className={cn('grid grid-cols-1 gap-5 3xl:gap-8 4xl:gap-9', className)}
    >
      {cardsInfo.map((stat: any) => (
        <MetricCard
          key={stat?.title + stat?.id}
          title={"Earnings"}
          metric={stat?.metric ? stat?.metric + ' AED' : '-'}
          metricClassName="lg:text-[22px]"
          icon={stat?.icon}
          iconClassName={cn(
            '[&>svg]:w-10 [&>svg]:h-8 lg:[&>svg]:w-11 lg:[&>svg]:h-9 w-auto h-auto p-0 bg-transparent -mx-1.5',
            stat?.id === '1' &&
            '[&>svg]:w-9 [&>svg]:h-7 lg:[&>svg]:w-[42px] lg:[&>svg]:h-[34px]',
            stat?.style
          )}
          chart={
            <ResponsiveContainer width="100%" height="100%">
              <BarChart barSize={5} barGap={2} data={stat?.chart}>
                <Bar dataKey="sale" fill={stat?.fill} radius={5} />
              </BarChart>
            </ResponsiveContainer>
          }
          chartClassName="hidden @[200px]:flex @[200px]:items-center h-14 w-24"
          className="@container [&>div]:items-center"
        >
          <Text className="mt-5 flex items-center border-t border-dashed border-gray-200 pt-4 leading-none text-gray-500">
            {stat?.description}
          </Text>
        </MetricCard>
      ))}
    </div>
  );
}
