  import { metaObject } from '@/config/site.config';
import PayoutDetailSettingsPage from '@/app/shared/account-settings/payout-details-settings';

export const metadata = {
  ...metaObject('Payout Details'),
};

export default function PayoutDetailsPage() {
  return <PayoutDetailSettingsPage />;
}
