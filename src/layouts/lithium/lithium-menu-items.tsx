import { routes, sellerRoutes } from '@/config/routes';
import { DUMMY_ID } from '@/config/constants';
import ShopIcon from '@/components/icons/shop';
import DicesIcon from '@/components/icons/dices';
// import ShoppingCartIcon from '@/components/icons/shopping-cart';
import ParcelMapIcon from '@/components/icons/parcel-map';
import PackageOpenIcon from '@/components/icons/package-open';
import { AiOutlineUnorderedList } from 'react-icons/ai';

export interface SubMenuItemType {
  name: string;
  description?: string;
  href: string;
}

export interface DropdownItemType {
  name: string;
  icon?: JSX.Element;
  href?: string;
  description?: string;
  subMenuItems?: SubMenuItemType[];
}

export type menuType = 'link' | 'collapse' | 'enhance' | 'text';

export interface MenuItemsType {
  id: string;
  name: string;
  type: menuType;
  icon?: JSX.Element;
  href?: string;
  popoverContentClassName?: string;
  dropdownItems?: DropdownItemType[];
}

export interface MenuItemProps {
  name: string;
  link: string;
  icon?: any;
  dropdownItems?: DropdownItemType[];
}
export const sellerDashboardMenu: MenuItemsType[] = [
  {
    id: '1',
    name: 'Dashboard',
    type: 'text',
    href: '/dashboard',
  },
  // {
  //   id: '4',
  //   name: 'My Products',
  //   type: 'link',
  //   href: '#',
  //   popoverContentClassName: 'flex flex-col',
  //   dropdownItems: [
  //     {
  //       name: 'All Products',
  //       href: '/my-products',
  //       icon: (
  //         <span>
  //           <ShopIcon className="h-5 w-5" />
  //         </span>
  //       ),
  //     },
  //     {
  //       name: 'Create & Sell Products',
  //       href: '/my-products/create',
  //       icon: (
  //         <span>
  //           <PackageOpenIcon className="h-5 w-5" />
  //         </span>
  //       ),
  //     },
  //   ],
  // },
  {
    id: '2',
    name: 'Orders',
    type: 'link',
    href: '#',
    popoverContentClassName: 'flex flex-col',
    dropdownItems: [
      {
        name: 'All Orders',
        href: '/orders',
        icon: (
          <span>
            <ParcelMapIcon className="h-5 w-5" />
          </span>
        ),
      },

      {
        name: 'Upload Order Files',
        href: sellerRoutes.uploadOrders,
        icon: (
          <span>
            <AiOutlineUnorderedList className="h-5 w-5" />
          </span>
        ),
      },
    ],
  },
  {
    id: '3',
    name: 'Products',
    type: 'link',
    href: '#',
    popoverContentClassName: 'flex flex-col',
    dropdownItems: [
      {
        name: 'All Products',
        href: '/products',
        icon: (
          <span>
            <DicesIcon className="h-5 w-5" />
          </span>
        ),
      },
      {
        name: 'Premimum Products',
        href: '/products?premium=true',
        icon: (
          <span>
            <PackageOpenIcon className="h-5 w-5" />
          </span>
        ),
      },
    ],
  },

  {
    id: '5',
    name: 'On Demand Product Request',
    type: 'text',
    href: '/demand-product-requests',
  },
  {
    id: '6',
    name: 'Subscriptions',
    type: 'text',
    icon: (
      <span>
        <AiOutlineUnorderedList className="h-5 w-5" />
      </span>
    ),
    href: sellerRoutes.subscriptions,
  },
];
