
import { Title } from '@/components/ui/text';
import ProductModernCard from '@/components/cards/product-modern-card';

export default function ProductDetailsRelatedProducts({ data }: any) {
  return (
    <section className="pt-10 @5xl:pt-12 @7xl:pt-14">
      <header className="mb-4 flex items-center justify-between">
        <Title as="h3" className="font-semibold">
          Similar Products
        </Title>
      </header>
      <div className="5xl:gap-x-7 7xl:grid-cols-5 grid grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-y-9">
        {data?.length !== 0 &&
          data?.map((product: any) => (
            <ProductModernCard key={product._id} product={product} />
          ))}
      </div>
    </section>
  );
}
