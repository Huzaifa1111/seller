'use client';

import { Sector, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import React, { useMemo, useState } from 'react';
import cn from '@/utils/class-names';
import { Title, Text } from '@/components/ui/text';
import Image from 'next/image';
import WidgetCard from '@/components/cards/widget-card';
import { useElementSize } from '@/hooks/use-element-size';
import Spinner from '@/components/ui/spinner';

const data = [
  { name: 'Books', value: 400 },
  { name: 'Kids', value: 300 },
  { name: 'Game', value: 300 },
  { name: 'Electronics', value: 200 },
];

const COLORS = ['#FA436B', '#4C2889', '#36A2EB', '#4BC0C0'];

export default function CustomerType({
  className,
  topSellingCategories,
  loader,
}: {
  className?: string;
  topSellingCategories?: any;
  loader?: any;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [chartRef, { width }] = useElementSize();

  const onPieEnter = (_: unknown, index: number) => {
    setActiveIndex(index);
  };
  const cardsInfo = useMemo(() => {
    let data: any = [];
    topSellingCategories?.map(
      (item: any) =>
        data?.push({
          name: item?.name,
          value: item?.count,
          percentage: item?.percentage,
        })
    );
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topSellingCategories]);

  const valueSum = cardsInfo.reduce(
    (total: any, item: any) => total + item?.value,
    0
  );

  return (
    <WidgetCard
      rounded="lg"
      title="Top Selling Categories"
      className={cn('grid', className)}
      headerClassName="mb-8 lg:mb-0"
      ref={chartRef}
    >
      {loader ? (
        <div className="flex h-full items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : topSellingCategories?.length === 0 ? (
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
          <div className="h-80 w-full max-w-full justify-around gap-6 @sm:pt-3 @7xl:gap-8 md:h-[26rem] 3xl:h-[22rem]">
            <ResponsiveContainer
              width={width - 56}
              height="100%"
              className="mx-auto"
            >
              <PieChart
                margin={{
                  top: -30,
                }}
              >
                <Pie
                  cx="50%"
                  cy="50%"
                  dataKey="value"
                  innerRadius="40%"
                  outerRadius="70%"
                  fill="#8884d8"
                  paddingAngle={2}
                  data={cardsInfo}
                  onMouseEnter={onPieEnter}
                  activeIndex={activeIndex}
                  label
                >
                  {cardsInfo.map((entry: any, index: any) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-6 @md:grid-cols-4">
            {cardsInfo.map((item: any, index: any) => (
              <div key={item.name} className="grid gap-2">
                <div className="flex items-center">
                  <span
                    className="me-2 h-2.5 w-3.5 flex-shrink-0"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <Text as="span" className=" whitespace-nowrap">
                    {item.name}
                  </Text>
                </div>
                <Text as="p" className="ms-5 font-medium">
                  {item?.percentage?.toFixed(2)}%
                </Text>
              </div>
            ))}
          </div>
        </React.Fragment>
      )}
    </WidgetCard>
  );
}
