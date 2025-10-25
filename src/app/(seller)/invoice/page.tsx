import { PiDownloadSimpleBold } from 'react-icons/pi';
import InvoiceDetails from './components/invoice-details';
import PrintButton from '@/app/shared/print-button';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import { Button } from '@/components/ui/button';
import { sellerRoutes } from '@/config/routes';
import Link from 'next/link';

export const metadata = {
  ...metaObject('Invoice'),
};

const pageHeader = {
  title: 'Invoice Details',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Home',
    },
    {
      href: sellerRoutes.subscriptions,
      name: 'Subscriptions',
    },
    {
      name: 'Invoice Details',
    },
  ],
};

export default function InvoiceDetailsPage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="hide_content_on_print mt-4 flex items-center gap-5 @lg:mt-0">
          <PrintButton />
          <Link href={sellerRoutes.subscriptions}>
            <Button className="w-full @lg:w-auto dark:bg-gray-100 dark:text-white dark:active:bg-gray-100">
              <PiDownloadSimpleBold className="me-9.5 h-[17px] w-[50px]" />
              Go Back
            </Button>
          </Link>
        </div>
      </PageHeader>
      <InvoiceDetails />
    </>
  );
}
