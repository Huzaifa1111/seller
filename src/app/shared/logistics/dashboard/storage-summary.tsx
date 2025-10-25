'use client';

import { Title, Text } from '@/components/ui/text';
import Image from 'next/image';
import WidgetCard from '@/components/cards/widget-card';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import React, { useMemo, useState } from 'react';
import Spinner from '@/components/ui/spinner';

const data = [
  { name: 'Available storage', value: 22 },
  { name: 'Total used storage', value: 78 },
];
const COLORS = ['#BFDBFE', '#0070F3'];

function CustomLabel(props: any) {
  const { cx, cy } = props.viewBox;
  return (
    <>
      <text
        x={cx}
        y={cy - 5}
        fill="#111111"
        className="recharts-text recharts-label"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <tspan alignmentBaseline="middle" fontSize="36px">
          {props.value1} %
        </tspan>
      </text>
      <text
        x={cx}
        y={cy + 20}
        fill="#666666"
        className="recharts-text recharts-label"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <tspan fontSize="14px">{props.value2}</tspan>
      </text>
    </>
  );
}

export default function StorageSummary({
  className,
  paymentMethodsInfo,
  loader,
}: {
  className?: string;
  paymentMethodsInfo?: any;
  loader?: any;
}) {
  const [selectedValue, setSelectedValue] = useState(0);

  const activeColorHandler = (percentage: any) => {
    if (percentage === selectedValue) {
      return '#0070F3';
    } else {
      return '#BFDBFE';
    }
  };

  // chart data
  const chartData = useMemo(() => {
    let data: any = [];
    paymentMethodsInfo?.map(
      (item: any) =>
        data?.push({
          name: item?._id?.toUpperCase(),
          value: item?.count,
          percentage: item?.percentage,
        })
    );
    if (data?.length > 0) {
      setSelectedValue(data[0]?.percentage);
    }
    return data;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentMethodsInfo]);
  return (
    <WidgetCard
      title={'Used Storage'}
      headerClassName="hidden"
      className={className}
    >
      {loader ? (
        <div className="flex h-full items-center justify-center">
          <Spinner className="h-32 w-32" />
        </div>
      ) : chartData?.length === 0 ? (
        <React.Fragment>
          <Title as="h3" className={'text-base font-semibold sm:text-lg'}>
            Payment Method
          </Title>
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
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Title as="h3" className={'text-base font-semibold sm:text-lg'}>
            Order Payment Methods Stats
          </Title>
          <div className="h-[373px] w-full @sm:py-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart className="[&_.recharts-layer:focus]:outline-none [&_.recharts-sector:focus]:outline-none dark:[&_.recharts-text.recharts-label]:first-of-type:fill-white">
                <Pie
                  data={chartData}
                  cornerRadius={40}
                  innerRadius={100}
                  outerRadius={120}
                  paddingAngle={10}
                  fill="#BFDBFE"
                  stroke="rgba(0,0,0,0)"
                  dataKey="value"
                  className="cursor-pointer"
                  onClick={(e) => setSelectedValue(e?.percentage)}
                >
                  <Label
                    width={30}
                    position="center"
                    content={
                      <CustomLabel
                        value1={selectedValue}
                        value2={'out of 100%'}
                      />
                    }
                  ></Label>
                  {chartData?.map((item: any, index: any) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={activeColorHandler(item?.percentage)}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="  ">
            {chartData?.map((item: any, index: any) => (
              <div
                key={item?.name}
                className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4 last:mb-0 last:border-0 last:pb-0"
              >
                <div
                  className="flex cursor-pointer items-center justify-start"
                  onClick={() => setSelectedValue(item?.percentage)}
                >
                  <span
                    className="me-2 h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: activeColorHandler(item?.percentage?.toFixed(2)),
                    }}
                  // style={{ backgroundColor: COLORS[index] }}
                  />
                  <Text
                    as="span"
                    className="font-lexend text-sm font-medium text-gray-900 dark:text-gray-700"
                  >
                    {item?.name}
                  </Text>
                </div>
                <Text as="span">{item?.percentage?.toFixed(2)}%</Text>
              </div>
            ))}
          </div>
        </React.Fragment>
      )}
    </WidgetCard>
  );
}
