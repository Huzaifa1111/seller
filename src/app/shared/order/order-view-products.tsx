'use client';

import Table, { HeaderCell } from '@/components/ui/table';
import AvatarCard from '@/components/ui/avatar-card';
import { Text } from '@/components/ui/text';
import { toCurrency } from '@/utils/to-currency';
import { CartItem } from '@/types';

const columns = [
  {
    title: <HeaderCell title="Product" />,
    dataIndex: 'product',
    key: 'product',
    width: 250,
    render: (_: any, row: any) => (
      <AvatarCard
        src={row.image ?? ''}
        name={row?.name ?? 'N/A'}
        description={row?.brandName ?? 'N/A'}

      />
    ),
  },
  {
    title: <HeaderCell title="Product Price" align="right" />,
    dataIndex: 'price',
    key: 'price',
    width: 200,
    render: (price: string) => (
      <Text className="text-end text-sm">{toCurrency(price)}</Text>
    ),
  },


  {
    title: <HeaderCell title="Sale Price" align="right" />,
    dataIndex: 'salePrice',
    key: 'salePrice',
    width: 200,
    render: (salePrice: string) => (
      <Text className="text-end text-sm">{toCurrency(salePrice)}</Text>
    ),
  },

  {
    title: <HeaderCell title="Quantity" align="center" />,
    dataIndex: 'quantity',
    key: 'quantity',
    width: 150,
    render: (quantity: number) => (
      <Text className="text-center text-sm font-semibold">{quantity}</Text>
    ),
  },

  {
    title: <HeaderCell title="Total" align="left" />,
    dataIndex: 'total',
    key: 'total',
    width: 200,
    render: (total: number) => total,
  },
];

export default function OrderViewProducts({ products = [] }: any) {
  const data = products?.map((product: any) => ({
    name: product?.title,
    image: product?.featuredImage,
    price: product?.price,
    salePrice: product?.salePrice,
    quantity: product?.qty,
    total: product?.price * product?.qty,
    brandName: product?.brand?.name
  }));
  return (
    <Table
      data={data}
      // @ts-ignore
      columns={columns}
      className="text-sm"
      variant="minimal"
      rowKey={(record) => record.id}
      scroll={{ x: 800 }}
    />
  );
}
