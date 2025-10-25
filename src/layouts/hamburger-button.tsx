'use client';

import {
  useDrawer,
  DrawerPlacements,
} from '@/app/shared/drawer-views/use-drawer';
import { ActionIcon } from '@/components/ui/action-icon';
import cn from '@/utils/class-names';
import { Drawer } from 'rizzui';
import Sidebar from '@/layouts/hydrogen/sidebar';

interface Props {
  sidebar: JSX.Element;
  handleOrderLinkClick: any;
  // placement?: DrawerPlacements;
  customSize?: string;
  className?: string;
}

export default function HamburgerButton({
  sidebar,
  handleOrderLinkClick,
  // placement = 'left',
  customSize = '320px',
  className,
}: Props) {
  const {
    openDrawer,
    closeDrawer,
    isOpen,
    // activeDrawer,
    view,
    placement,
  }: any = useDrawer();

  return (
    <>
      <ActionIcon
        aria-label="Open Sidebar Menu"
        variant="text"
        className={cn('me-3 h-auto w-auto p-0 sm:me-4 xl:hidden', className)}
        onClick={() =>
          openDrawer({
            view: (
              <Sidebar
                handleOrderLinkClick={handleOrderLinkClick}
                className="static w-full 2xl:w-full"
                closeDrawer={closeDrawer}
              />
            ),
            placement: 'left',
            customSize,
          })
        }
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-6 w-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5"
          />
        </svg>
      </ActionIcon>

      <Drawer
        isOpen={isOpen}
        placement={placement}
        customSize={customSize}
        onClose={closeDrawer}
      >
        {view}
      </Drawer>
    </>
  );
}
