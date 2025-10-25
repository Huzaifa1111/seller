import Link from 'next/link';
import { PiPlusBold } from 'react-icons/pi';
import { sellerRoutes } from '@/config/routes';
import { Button } from '@/components/ui/button';
import ProductsTable from './list/table';
import { metaObject } from '@/config/site.config';
import PageHeader from '@/app/shared/page-header';

export const metadata = {
    ...metaObject('Products'),
};

const pageHeader = {
    title: 'Products',
    breadcrumb: [
        {
            href: sellerRoutes.dashboard,
            name: 'Dashboard',
        },
        {
            name: 'Products List',
        },
    ],
};

export default function ProductsPage({ isPremium, isSellerProduct }: any) {
    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                    <Link href={sellerRoutes?.createMyProducts} className=" ">
                        <Button tag="span" className=" ">
                            <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
                            Add New Product
                        </Button>
                    </Link>
                </div>
            </PageHeader>
            <ProductsTable isPremium={isPremium} isSellerProduct={isSellerProduct} />
        </>
    );
}
