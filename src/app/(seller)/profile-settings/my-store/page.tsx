import { metaObject } from '@/config/site.config';
import StoreSettingsView from '@/app/shared/account-settings/store-settings';

export const metadata = {
  ...metaObject('Store Settings'),
};

export default function MyStoreSettingsPage() {
  return <StoreSettingsView />;
}
