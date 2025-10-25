import dynamic from 'next/dynamic';
import PageHeader from '@/app/shared/page-header';
import { sellerRoutes } from '@/config/routes';
import FileStats from './file-stats';
import UploadButton from '@/app/shared/upload-button';
import PageLayout from './page-layout';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Upload Order Files'),
};

const FileUpload = dynamic(
  () => import('@/app/shared/orders-file-upload/file-upload'),
  {
    ssr: false,
  }
);

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
};

export default function FileListPage({ params, searchParams }: Props) {
  let layoutName: string = searchParams?.layout ?? '';

  layoutName = layoutName?.charAt(0).toUpperCase() + layoutName.slice(1);

  const pageHeader = {
    title: 'Upload Order Files',
    breadcrumb: [
      {
        href: sellerRoutes.dashboard,
        name: 'Dashboard',
      },
      {
        href: sellerRoutes.uploadOrders,
        name: 'Files',
      },
    ],
  };

  return (
    <div className="px-3 2xl:px-0">
      <PageHeader
        title={pageHeader.title}
        breadcrumb={pageHeader.breadcrumb}
        className=""
      >
        <UploadButton modalView={<FileUpload />} />
      </PageHeader>
      <FileStats className="mb-6 @5xl:mb-8 @7xl:mb-11" />
      <PageLayout />
    </div>
  );
}
