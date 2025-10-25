
'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { ActionIcon } from '@/components/ui/action-icon';
import { Text } from '@/components/ui/text';
import SearchWidget from '@/components/search/search';
import MessagesDropdown from '@/layouts/messages-dropdown';
import NotificationDropdown from '@/layouts/notification-dropdown';
import ProfileMenu from './profile-menu';
import SettingsButton from '@/components/settings/settings-button';
import HamburgerButton from '@/layouts/hamburger-button';
// import Logo from '@/components/logo';
import Logo from '/public/naxi-logo-white.png';

import {
  PiBellSimpleRingingDuotone,
  PiChatsCircleDuotone,
  PiGearDuotone,
  PiMagnifyingGlassDuotone,
  PiX,
} from 'react-icons/pi';
import cn from '@/utils/class-names';
import { sellerDashboardMenu } from '@/layouts/lithium/lithium-menu-items';
import HeaderMenuLeft from '@/layouts/lithium/lithium-header-left-menu';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '@/layouts/hydrogen/sidebar';
import { useIsMounted } from '@/hooks/use-is-mounted';
import { useWindowScroll } from '@/hooks/use-window-scroll';
import MainLogo from '@public/naxi-logo.png';
import Image from 'next/image';
import { useGetProfileDetailsQuery } from '@/services/user';
import { sellerRoutes } from '@/config/routes';

function HeaderMenusLeft() {
  const pathname = usePathname();
  const [hoveredMenu, setHoveredMenu] = useState<string>('');

  useEffect(() => {
    setHoveredMenu('');
  }, [pathname]);

  return (
    <ul className="flex gap-8">
      {sellerDashboardMenu.map((menu) => (
        <HeaderMenuLeft
          hoveredMenu={hoveredMenu}
          onLeave={() => setHoveredMenu('')}
          onHover={() => setHoveredMenu(menu.id)}
          key={menu.name + '-' + menu.id}
          menu={menu}
        />
      ))}
    </ul>
  );
}

function HeaderMenuRight({
  userData,
}: React.PropsWithChildren<{ userData: any }>) {
  return (
    <div className="ms-auto flex shrink-0 items-center gap-2 text-gray-700 xs:gap-3 xl:gap-4">
      {/* <MessagesDropdown>
        <ActionIcon
          aria-label="Messages"
          variant="text"
          className={cn(
            ' relative h-[34px] w-[34px] overflow-hidden rounded-full md:h-9 md:w-9 3xl:h-10 3xl:w-10 '
          )}
        >
          <PiChatsCircleDuotone className="h-6 w-auto" />
          <Badge
            renderAsDot
            color="success"
            enableOutlineRing
            className="absolute right-1 top-2.5 -translate-x-1 -translate-y-1/4"
          />
        </ActionIcon>
      </MessagesDropdown> */}
      {
        <NotificationDropdown>
          <ActionIcon
            aria-label="Notification"
            variant="text"
            className={cn(
              'relative h-[34px] w-[34px] overflow-hidden rounded-full text-white hover:text-white md:h-9 md:w-9 3xl:h-10 3xl:w-10'
            )}
          >
            <PiBellSimpleRingingDuotone className="h-6 w-auto" />
            <Badge
              renderAsDot
              color="warning"
              enableOutlineRing
              className="absolute right-1 top-2.5 -translate-x-1 -translate-y-1/4"
            />
          </ActionIcon>
        </NotificationDropdown>
      }
      {/* <SettingsButton className="rounded-full text-gray-700 shadow-none backdrop-blur-none hover:text-gray-1000 dark:bg-gray-100/0 3xl:h-10 3xl:w-10">
        <PiGearDuotone className="h-[22px] w-auto animate-spin-slow" />
      </SettingsButton> */}

      <ProfileMenu
        buttonClassName="w-auto sm:w-auto p-1 border border-gray-300"
        avatarClassName="!w-7 !h-7 sm:!h-8 sm:!w-8"
        userData={userData}
      />
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isMounted = useIsMounted();
  const windowScroll = useWindowScroll();
  const [showHeader, setShowHeader] = useState(true);
  const [showOrderPopup, setShowOrderPopup] = useState(false);

  const {
    data: userData,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProfileDetailsQuery({});

  const handleOrderLinkClick = () => {
    setShowOrderPopup(true);
  };

  const handleCloseOrderPopup = () => {
    setShowOrderPopup(false);
  };

  const handleSubmitOrderPopup = (trackingNumber: string) => {
    // Add logic to handle the order tracking number
  };

  useEffect(() => {
    setShowHeader(
      pathname !== '/' &&
        pathname !== '/sign-up' &&
        pathname !== '/forget-password'
    );
  }, [pathname]);

  return (
    <>
      {showHeader && (
        <header
          className={cn(
            'hide_content_on_print sticky top-0 z-50 flex items-center justify-between !bg-[#175cff] bg-gray-0/80  px-12 py-4 backdrop-blur-xl md:px-5 2xl:px-12 3xl:px-5',
            ((isMounted && windowScroll.y) as number) > 2 ? 'card-shadow' : ''
          )}
        >
          <div className="hidden items-center gap-3 xl:flex">
            <Link
              aria-label="Site Logo"
              href={sellerRoutes.dashboard}
              className="me-4 hidden w-[130px] shrink-0 text-gray-900 lg:me-5 xl:block 2xl:w-[155px]"
            >
              <Image alt="Naxi" src={Logo} width={100} height={100} />
            </Link>
            <HeaderMenusLeft />

            {
              <Link
                href="#"
                className={cn(
                  'hover:bg-white-100 hover:dark:bg-white-50/50 flex items-center gap-3 whitespace-nowrap rounded-md bg-gray-100/0 px-3 py-2 font-medium text-white duration-200'
                )}
                onClick={handleOrderLinkClick}
              >
                <span className="relative block">Track Order</span>
              </Link>
            }
          </div>

          <div className="flex w-full items-center gap-5 xl:w-auto 3xl:gap-6">
            <div className="items-left flex w-full max-w-2xl gap-6  xl:w-auto">
              <HamburgerButton
                className="text-white"
                handleOrderLinkClick={handleOrderLinkClick}
                sidebar={<Sidebar className="static w-full 2xl:w-full" />}
              />
              {/* <Sidebar className="static w-full 2xl:w-full" /> */}
              <Link
                aria-label="Site Logo"
                href={'#'}
                className="shrink-0 text-white lg:me-5 xl:hidden"
              >
                {/* <Logo iconOnly={true} /> */}
                <Image alt="Hello" src={Logo} width={100} height={100} />
              </Link>
              {/* <SearchWidget
                icon={
                  <PiMagnifyingGlassDuotone className="h-[20px] w-[20px]" />
                }
                className={cn(
                  'text-white !border-none !px-[10px] !rounded-full !hover:border-transparent !hover:focus-visible:outline-none'
                )}
              /> */}
            </div>
            <HeaderMenuRight userData={userData} />
          </div>
        </header>
      )}
      {showOrderPopup && (
        <OrderPopup
          onClose={handleCloseOrderPopup}
          onSubmit={handleSubmitOrderPopup}
        />
      )}
    </>
  );
}

interface OrderPopupProps {
  onClose: () => void;
  onSubmit: (trackingNumber: string) => void;
}

const OrderPopup: React.FC<OrderPopupProps> = ({ onClose, onSubmit }) => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    
    if (!trackingNumber.trim()) {
      return;
    }
    
    // Close the popup first
    onClose();
    
    // Then navigate to the track order page
    router.push(`/order/track/${trackingNumber}`);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 top-0 z-50 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div className="z-90 relative min-w-[32rem] rounded-lg bg-white px-8 pb-8 pt-12">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-600 hover:text-gray-800 focus:outline-none"
        >
          <PiX size={24} />
        </button>
        <form onSubmit={handleSubmit}>
          <label className="mb-4 block text-lg font-medium text-gray-800">
            Enter Order Number:
          </label>
          <input
            type="text"
            required
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            className="w-full rounded-md border px-3 py-2"
            placeholder="Enter TRACK-001 for demo"
          />
          <div className="mt-2">
            <Text className="text-sm text-gray-500">
              Demo: Use <span className="font-mono text-blue-600">TRACK-001</span> to test
            </Text>
          </div>
          <div className="mt-4 flex justify-end pt-4">
            <button
              type="submit"
              className="hover:bg-blue-600 rounded-md bg-black px-4 py-2 text-white"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-4 rounded-md bg-gray-300 px-4 py-2 text-gray-800 hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
