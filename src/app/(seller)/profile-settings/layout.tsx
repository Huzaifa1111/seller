import { routes, sellerRoutes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import ProfileSettingsNav from './navigation';

const pageHeader = {
  title: 'Account Settings',
  breadcrumb: [
    {
      href: sellerRoutes.dashboard,
      name: 'Home',
    },
    {
      href: '#',
      name: 'Account Settings',
    },
  ],
};

export default function ProfileSettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader
        title={pageHeader?.title}
        breadcrumb={pageHeader.breadcrumb}
      />
      <ProfileSettingsNav />
      {children}
    </>
  );
}
