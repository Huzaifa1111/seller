import { sellerRoutes } from '@/config/routes';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import { LuListChecks } from 'react-icons/lu';
import ShopIcon from '@/components/icons/shop';
import { MdDashboardCustomize, MdFileUpload, MdListAlt, MdOutlineSubscriptions } from 'react-icons/md';
import { PiPackageDuotone, PiUserGearDuotone } from 'react-icons/pi';

export const menuItems = [
  // label end

  {
    name: 'Dashboard',
    href: sellerRoutes.dashboard,
    icon: <MdDashboardCustomize />,
  },
  {
    name: 'My Products',
    href: '#',
    icon: <ShopIcon />,
    dropdownItems: [
      {
        name: 'All Products',
        href: sellerRoutes.myProducts,
      },
      {
        name: 'Create New',
        href: sellerRoutes.createMyProducts,
      },
    ],
  },
  {
    name: 'Orders',
    href: sellerRoutes.orders,
    icon: <MdListAlt />,
  },

  {
    name: 'Upload Orders',
    href: sellerRoutes.uploadOrders,
    icon: <MdFileUpload />,
  },
  {
    name: 'Products',
    href: sellerRoutes.myProducts,
    icon: <PiPackageDuotone />,
    dropdownItems: [
      {
        name: 'Products',
        href: sellerRoutes.products,
      },
      {
        name: 'Premium Products',
        href: sellerRoutes.premiumProducts,
      },
    ],
  },

  {
    name: 'Demand Product Requests',
    href: sellerRoutes?.demandProductRequest,
    icon: <LuListChecks />,
  },
  {
    name: 'Subscriptions',
    href: sellerRoutes.subscriptions,
    icon: <MdOutlineSubscriptions />,
  },
  {
    name: 'Track Order',
    href: '#',
    icon: <HiMagnifyingGlass />,
  },

  {
    name: 'My Account',
    href: sellerRoutes.settings.profile,
    icon: <PiUserGearDuotone />,
  },
];
