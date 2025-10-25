'use client';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover } from '@/components/ui/popover';
import { Title, Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { appRoutes, sellerRoutes } from '@/config/routes';
import cn from '@/utils/class-names';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const menuItems = [
  {
    name: 'My Profile',
    href: sellerRoutes.settings.profile,
  },
  {
    name: 'My Subscription',
    href: sellerRoutes.subscriptions,
  },
  {
    name: 'Change Password',
    href: sellerRoutes.settings.passwordChange,
  },
  {
    name: 'My Wallet',
    href: sellerRoutes.wallet,
  },
];

function DropdownMenu({ userData }: { userData: any }) {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = appRoutes?.signIn;
  };
  return (
    <div className="  text-left rtl:text-right">
      <div className="flex items-center border-b border-gray-300 px-6 pb-5 pt-6">
        <Avatar
          src={
            userData?.data?.profileAvatar
              ? userData?.data?.profileAvatar
              : 'https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-11.webp'
          }
          name={userData?.data?.firstName || ''}
          color="invert"
        />
        <div className="ms-3">
          <Title as="h6" className="font-semibold">
            {userData?.data && userData?.data?.firstName
              ? userData?.data?.firstName + ' ' + userData?.data?.lastName
              : 'Update Name'}
          </Title>
          <Text className="text-gray-600">{userData?.data?.email}</Text>
        </div>
      </div>
      <div className="grid px-3.5 py-3.5 font-medium text-gray-700">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="group my-0.5 flex items-center rounded-md px-2.5 py-2 hover:bg-gray-100 focus:outline-none hover:dark:bg-gray-50/50"
          >
            {item.name}
          </Link>
        ))}
      </div>
      <div className="border-t border-gray-300 px-6 pb-6 pt-5">
        <Button
          className="h-auto w-full justify-start p-0 font-medium text-gray-700 outline-none focus-within:text-gray-600 hover:text-gray-900 focus-visible:ring-0"
          variant="text"
          onClick={handleLogout}
          // onClick={() => signOut()}
        >
          Sign Out
        </Button>
      </div>
    </div>
  );
}

export default function ProfileMenu({
  buttonClassName,
  avatarClassName,
  userData,
}: {
  buttonClassName?: string;
  avatarClassName?: string;
  userData: any;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Popover
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      content={() => <DropdownMenu userData={userData} />}
      shadow="sm"
      placement="bottom-end"
      className="z-50 p-0 dark:bg-gray-100 [&>svg]:dark:fill-gray-100"
    >
      <button
        className={cn(
          'w-9 shrink-0 rounded-full outline-none focus-visible:ring-[1.5px] focus-visible:ring-gray-400 focus-visible:ring-offset-2 active:translate-y-px sm:w-10',
          buttonClassName
        )}
      >
        <Avatar
          src={
            userData?.data?.profileAvatar
              ? userData?.data?.profileAvatar
              : 'https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-11.webp'
          }
          name={userData?.data?.firstName || ''}
          color="invert"
          className={cn('!h-9 w-9 sm:!h-10 sm:w-10', avatarClassName)}
        />
      </button>
    </Popover>
  );
}
