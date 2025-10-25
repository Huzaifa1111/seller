import BillingSettingsView from './components/billing-settings';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Subscriptions'),
};

export default function IntegrationSettingsFormPage() {
  return (
    <div>
      <BillingSettingsView />
    </div>
  );
}
