'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import HourGlassIcon from '@/components/icons/hour-glass';
import WeighingScale from '@/components/icons/weighing-scale';
import React, { useMemo } from 'react';
import Image from 'next/image';
import Spinner from '@/components/ui/spinner';

const data = [
  { name: 'Total:', value: 20, color: '#3872FA' },
  { name: 'In Progress:', value: 18, color: '#eab308' },
  { name: 'Our For Delivery:', value: 35, color: '#10b981' },
  { name: 'Completed:', value: 135, color: '#8884d8' },
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// color handler handler
const chartColorHandler = (value: string) => {
  switch (value) {
    case 'completed':
      return '#8884d8';
    case 'pending':
      return '#eab308';
    case 'processing':
      return '#10b981';
    case 'refunded':
      return '#3872FA';
    case 'cancelled':
      return '#2999FA';
    default:
      return '';
  }
};

export default function FleetStatus({
  className,
  statusInfo,
  loader,
}: {
  className?: string;
  statusInfo?: any;
  loader?: any;
}) {
  // cardsInfo
  const chartData = useMemo(() => {
    let data: any = [];
    statusInfo?.map(
      (item: any) =>
        data?.push({
          name: item?._id?.toUpperCase(),
          value: item?.count,
          color: chartColorHandler(item?._id),
          percentage: item?.percentage?.toFixed(2),
        })
    );
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusInfo]);

  return (
    <div className={cn('flex flex-col gap-5 border-0 p-0 lg:p-0', className)}>
      <div className="grid items-start rounded-lg border border-gray-300 p-5 @xl:grid-cols-2 lg:p-7">
        <Title
          as="h3"
          className="col-span-full mb-8 text-base font-semibold sm:text-lg"
        >
          Order Status Summary
        </Title>
        {loader ? (
          <div className="flex h-full items-center justify-center">
            <Spinner className="h-32 w-32" />
          </div>
        ) : chartData?.length === 0 ? (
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
            <div className="mb-6 w-full @3xl:w-40 @4xl:mb-0">
              <div className="mx-auto h-44 w-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart className="[&_.recharts-layer:focus]:outline-none [&_.recharts-sector:focus]:outline-none dark:[&_.recharts-text.recharts-label]:first-of-type:fill-white">
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderCustomizedLabel}
                      outerRadius={80}
                      fill="#8884d8"
                      strokeWidth={2}
                      dataKey="value"
                    >
                      {chartData.map((item: any, index: any) => (
                        <Cell
                          key={index}
                          fill={item?.color}
                          stroke={item?.color}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 text-center font-semibold text-gray-800">
                Status Graph
              </p>
            </div>
            <div className="">
              {chartData.map((item: any, index: any) => (
                <div
                  key={index}
                  className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4 last:mb-0 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-start">
                    <span
                      className="me-2 h-2 w-2 rounded-full"
                      style={{ backgroundColor: item?.color }}
                    />
                    <Title as="h5" className=" text-sm font-medium">
                      {item.name}
                    </Title>
                  </div>
                  <Text as="span">{item?.value}</Text>
                </div>
              ))}
              {/* <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4 last:mb-0 last:border-0 last:pb-0">
            <div className="flex items-center justify-start">
              <span
                className="me-2 h-2 w-2 rounded-full"
                style={{ backgroundColor: 'red' }}
              />
              <Title as="h5" className=" text-sm font-medium">
                Total Fleet:
              </Title>
            </div>
            <Text as="span">73</Text>
          </div> */}
            </div>
          </React.Fragment>
        )}
      </div>
      <div className="grid gap-5 rounded-lg border border-gray-300 p-4 @2xl:grid-cols-2 @2xl:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center">
            <HourGlassIcon className="h-8 w-8" />
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">4-6 Hrs</p>
            <p>Avg. Processing Time</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center">
            <WeighingScale className="h-8 w-8" />
          </div>
          <div>
            <p className="text-base font-semibold text-gray-900">24 Hrs</p>
            <p>Avg. Delivery Time </p>
          </div>
        </div>
      </div>
    </div>
  );
}
