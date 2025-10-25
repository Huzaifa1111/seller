import Products from './components';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Products'),
};

export default function RealEstatePage() {
  return (
    <div>
      <Products />
    </div>
  );
}
