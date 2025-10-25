import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import useAuth from '../hooks/useAuth';
import LoadingScreen from '@/components/loadingScreen';
import { appRoutes, sellerRoutes } from '@/config/routes';

export default function AuthGuard({ children }: any) {
  const { isAuthenticated, isInitialized } = useAuth();
  const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE;

  const { push } = useRouter();
  const pathname: any = usePathname();
  const [requestedLocation, setRequestedLocation] = useState<any>(null);

  const getLocal: any =
    localStorage.getItem('session') &&
    JSON.parse(localStorage.getItem('session') || '');

  const userEmail = getLocal?.user?.email || null;

  useEffect(() => {
    if (requestedLocation && pathname !== requestedLocation) {
      setRequestedLocation(null);
      push(requestedLocation);
    }
  }, [pathname, push, requestedLocation]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }
  const isPublicRoute = Object?.values(appRoutes)?.includes(pathname);
  const isSettingsRoute = Object?.values(sellerRoutes?.settings)?.includes(
    pathname
  );

  const allowUser =
    process.env.NEXT_PUBLIC_ALLOWED_USERS?.split('-').includes(userEmail);

  // if (isAuthenticated || isPublicRoute) {
  //   if (
  //     isMaintenance === 'on' &&
  //     !isPublicRoute &&
  //     !isSettingsRoute &&
  //     !allowUser &&
  //     pathname !== sellerRoutes?.sellerMaintenance
  //   ) {
  //     return push(sellerRoutes?.sellerMaintenance);
  //   }
  //   if (pathname == appRoutes.resetPassword) {
  //     return children;
  //   }

  //   if (isAuthenticated && isPublicRoute) return push(sellerRoutes?.dashboard);
  //   return children;
  // } else {
  //   return push(appRoutes?.signIn);
  // }

  if (!isAuthenticated) {
    return children;
  }

  if (isAuthenticated && isPublicRoute) {
    return push(sellerRoutes?.dashboard);
  }

  if (pathname == sellerRoutes.sellerMaintenance) {
    return children;
  }

  // if (
  //   isMaintenance === 'on' &&
  //   !isSettingsRoute &&
  //   !allowUser &&
  //   pathname !== sellerRoutes?.sellerMaintenance
  // ) {
  //   return push(sellerRoutes?.sellerMaintenance);
  // }

  return children;
}
