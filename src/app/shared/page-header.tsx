import { Title } from '@/components/ui/text';
import Breadcrumb from '@/components/ui/breadcrumb';
import cn from '@/utils/class-names';

export type PageHeaderTypes = {
  title: string;
  breadcrumb: { name: string; href?: string }[];
  className?: string;
};

export default function PageHeader({
  title,
  breadcrumb,
  children,
  className,
}: React.PropsWithChildren<PageHeaderTypes>) {
  return (
    <header
      className={cn(
        ` mb-6 flex flex-col @lg:flex-row @lg:items-center @lg:justify-between xs:-mt-2 lg:mb-7`,
        className
      )}
    >
      <div>
        <Title as="h2" className="mb-2 text-[22px] lg:text-2xl 4xl:text-[26px]">
          {title}
        </Title>
        <div className="hide_content_on_print flex flex-col justify-between lg:flex-row">
          <Breadcrumb
            separator=""
            separatorVariant="circle"
            className="flex-wrap"
          >
            {breadcrumb.map((item) => (
              <Breadcrumb.Item
                key={item?.name}
                {...(item?.href && { href: item?.href })}
              >
                {item?.name}
              </Breadcrumb.Item>
            ))}
          </Breadcrumb>
          <div className="w-full lg:w-fit">{children}</div>
        </div>
      </div>
    </header>
  );
}
