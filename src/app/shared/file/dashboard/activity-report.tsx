'use client';

import React from 'react';
import { Title, Text } from '@/components/ui/text';
import WidgetCard from '@/components/cards/widget-card';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { CustomTooltip } from '@/components/charts/custom-tooltip';
import SimpleBar from '@/components/ui/simplebar';
import { useMedia } from '@/hooks/use-media';
import { AmazonIcon } from '../../icons';
import Image from 'next/image';
import Spinner from '@/components/ui/spinner';

export default function ActivityReport({
  className,
  ordersSourcesData,
  loader,
}: {
  className?: string;
  ordersSourcesData?: any;
  loader?: any;
}) {
  const isTablet = useMedia('(max-width: 800px)', false);
  // cardsInfo
  const totalValueHandler = (key: string) => {
    let total: any = 0;
    ordersSourcesData?.map(
      (item: any) => (total = parseInt(item[key]) + total)
    );
    return total;
  };
  return (
    <WidgetCard
      title={'Order Source Summary'}
      titleClassName="text-lg xl:text-xl font-semibold"
      className={className}
    >
      {loader ? (
        <div className="flex h-full items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : ordersSourcesData?.length === 0 ? (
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
        <React.Fragment>
          <div className="mt-3 flex items-center 2xl:mt-5">
            <div className="me-9 flex items-center">
              <div className="me-3 flex items-center justify-center rounded bg-[#00D1FF] p-2 text-white">
                {/* <Pidarazimple className="h-6 w-6" /> */}
                <AmazonIcon />
              </div>
              <div>
                {/* <Text className="text-gray-500">daraz</Text> */}
                <Text className="font-lexend text-sm font-semibold text-gray-900 2xl:text-base dark:text-gray-700">
                  Amazon: {totalValueHandler('amazon')}
                </Text>
              </div>
            </div>
            <div className="me-9 flex items-center">
              <div className="me-3 flex items-center justify-center rounded bg-[#6B46FF] p-2 text-white">
                <div className="flex h-6 h-fit w-6 items-center justify-center text-xl font-medium">
                  N
                </div>
              </div>
              <div>
                {/* <Text className="text-gray-500">amazon</Text> */}
                <Text className="font-lexend text-sm font-semibold text-gray-900 2xl:text-base dark:text-gray-700">
                  Namshi: {totalValueHandler('namshi')}
                </Text>
              </div>
            </div>
            <div className="me-9 flex items-center">
              <div className="me-3 flex items-center justify-center rounded bg-[#2Bcccc] p-2 text-white">
                <div className="flex h-6 h-fit w-6 items-center justify-center text-xl font-medium">
                  O
                </div>
              </div>
              <div>
                {/* <Text className="text-gray-500">amazon</Text> */}
                <Text className="font-lexend text-sm font-semibold text-gray-900 2xl:text-base dark:text-gray-700">
                  Others: {totalValueHandler('other')}
                </Text>
              </div>
            </div>
            <div className="me-9 flex items-center">
              <div className="me-3 flex items-center justify-center rounded bg-[#1Beeee] p-2 text-white">
                <div className="flex h-6 h-fit w-6 items-center justify-center text-xl font-medium">
                  S
                </div>
              </div>
              <div>
                {/* <Text className="text-gray-500">amazon</Text> */}
                <Text className="font-lexend text-sm font-semibold text-gray-900 2xl:text-base dark:text-gray-700">
                  Ownstore: {totalValueHandler('ownstore')}
                </Text>
              </div>
            </div>
            <div className="flex items-center">
              <div className="me-3 flex items-center justify-center rounded bg-[#10b981] p-2 text-white">
                <div className="flex h-6 h-fit w-6 items-center justify-center text-xl font-medium">
                  N
                </div>
              </div>
              <div>
                {/* <Text className="text-gray-500">amazon</Text> */}
                <Text className="font-lexend text-sm font-semibold text-gray-900 2xl:text-base dark:text-gray-700">
                  Noon: {totalValueHandler('noon')}
                </Text>
              </div>
            </div>
          </div>
          <SimpleBar>
            <div className="h-96 w-full pt-9">
              <ResponsiveContainer
                width="100%"
                height="100%"
                {...(isTablet && { minWidth: '700px' })}
              >
                <AreaChart
                  data={ordersSourcesData}
                  margin={{
                    left: -16,
                  }}
                  className="[&_.recharts-cartesian-axis-tick-value]:fill-gray-500 rtl:[&_.recharts-cartesian-axis.yAxis]:-translate-x-12 [&_.recharts-cartesian-grid-vertical]:opacity-0"
                >
                  <defs>
                    <linearGradient id="daraz" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6B46FF" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#6B46FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="amazon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D1FF" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#00D1FF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="noon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="8 10" strokeOpacity={0.435} />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    className=" "
                  />
                  <YAxis tickLine={false} className=" " />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="daraz"
                    stroke="#6B46FF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#daraz)"
                  />
                  <Area
                    type="monotone"
                    dataKey="amazon"
                    stroke="#00D1FF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#amazon)"
                  />
                  <Area
                    type="monotone"
                    dataKey="noon"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#noon)"
                  />
                  <Area
                    type="monotone"
                    dataKey="namshi"
                    stroke="#6B46FF"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#namshi)"
                  />
                  <Area
                    type="monotone"
                    dataKey="other"
                    stroke="#2Bcccc"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#other)"
                  />
                  <Area
                    type="monotone"
                    dataKey="ownstore"
                    stroke="#1Beeee"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#ownstore)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </SimpleBar>
        </React.Fragment>
      )}
    </WidgetCard>
  );
}
