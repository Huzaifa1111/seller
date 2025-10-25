'use client';
import Link from 'next/link';
import Image from 'next/image';
import { sellerRoutes } from '@/config/routes';
import { Button } from '@/components/ui/button';
import WelcomeBanner from '@/components/banners/welcome';
import StatCards from '../ecommerce/dashboard/stat-cards';
import PlatformVideos from '../ecommerce/dashboard/platform-videos';
import BestSellers from '../ecommerce/dashboard/best-sellers';
import { PiMagnifyingGlass } from 'react-icons/pi';
import welcomeImg from '@public/shop-illustration.png';
import HandWaveIcon from '@/components/icons/hand-wave';
import FleetStatus from '../logistics/dashboard/fleet-status';
import ProfitChart from '../logistics/dashboard/profit';
import ActivityReport from '../file/dashboard/activity-report';
import PaymentMethods from '../logistics/dashboard/storage-summary';
import { useGetProfileDetailsQuery } from '@/services/user';
import {
  useGetDashboardStats1Query,
  useGetDashboardStats2Query,
} from '@/services/dashboard';
import CustomerType from '../support/dashboard/customer-type';
import { useState } from 'react';



export default function Dashboard() {


  const [currentTime, setCurrentTime] = useState(new Date());



  const getTagline = () => {
    const hours = currentTime.getHours();
    if (hours >= 5 && hours < 12) return "Good Morning";
    else if (hours >= 12 && hours < 16) return "Good Afternoon";
    else if (hours >= 16 && hours < 24) return "Good Evening";
    else return "Good Day";
  }


  const {
    data: userData,
    isLoading: isUserDataLoading,
    isError: isUserDataError,
  } = useGetProfileDetailsQuery({});



  // API CALL for dashboard.
  const { data: dashboardStats1, isLoading: isDashboardStats1Loading } =
    useGetDashboardStats1Query({});
  const { data: dashboardStats2, isLoading: isDashboardStats2Loading } =
    useGetDashboardStats2Query({});

  return (
    <div className="@container">
      <div className="grid-cols-1 gap-6 space-y-6 @4xl:grid-cols-2 @7xl:grid-cols-12 @[1300px]:grid @[1300px]:space-y-0 3xl:gap-8">
        <WelcomeBanner
          title={
            <>
              {getTagline()}, <br />{' '}
              {userData?.data?.firstName + ' ' + userData?.data?.lastName} { }
              <HandWaveIcon className="inline-flex h-8 w-8" />
            </>
          }
          description={
            'Here’s What happening on your dashboard today. See the statistics at once.'
          }
          media={
            <div className="absolute -bottom-6 end-4 hidden w-[300px] @2xl:block lg:w-[320px] 2xl:-bottom-7 2xl:w-[330px]">
              <div className="relative">
                <Image
                  src={welcomeImg}
                  alt="Welcome shop image form freepik"
                  className="dark:brightness-95 dark:drop-shadow-md"
                />
              </div>
            </div>
          }
          contentClassName="@2xl:max-w-[calc(100%-340px)]"
          className="border border-gray-200 bg-gray-0 pb-8 @4xl:col-span-2 @7xl:col-span-8 lg:pb-9 dark:bg-gray-100/30"
        >
          <Link href={sellerRoutes?.products} className="inline-flex">
            <Button
              tag="span"
              className="h-[38px] shadow md:h-10 dark:bg-gray-100 dark:text-gray-900"
            >
              <PiMagnifyingGlass className="me-1 h-4 w-4" /> See Latest Added
              Products
            </Button>
          </Link>
        </WelcomeBanner>

        <StatCards
          earningsInfo={dashboardStats1?.data?.earningsInfo}
          className="@2xl:grid-cols-3 @3xl:gap-6 @4xl:col-span-2 @7xl:col-span-8"
        />
        <PlatformVideos className="h-full @7xl:col-span-4 @7xl:col-start-9 @7xl:row-start-1 @7xl:row-end-3" />
        <BestSellers
          topSellingProducts={dashboardStats1?.data?.topSellingProds}
          className="@7xl:col-span-6 @[90rem]:col-span-6"
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
        />

        <CustomerType
          topSellingCategories={dashboardStats1?.data?.topSellingCats}
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
          className="@7xl:col-span-6 @[90rem]:col-span-6"
        />
        <FleetStatus
          statusInfo={dashboardStats2?.data?.statusInfo}
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
          className="col-span-full @3xl:col-span-6 @[1429px]:col-span-4"
        />
            <PaymentMethods
          paymentMethodsInfo={dashboardStats2?.data?.paymentMethodsInfo}
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
          className="col-span-full @3xl:col-span-6 @[1429px]:col-span-4"
        />
        <ProfitChart
          monthsProfit={dashboardStats2?.data}
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
          className="col-span-full @3xl:col-span-full @[1429px]:col-span-8"
        />
        <ActivityReport
          ordersSourcesData={dashboardStats2?.data?.ordersSourcesData}
          loader={isDashboardStats1Loading || isDashboardStats2Loading}
          className="col-span-full @3xl:col-span-full @[1429px]:col-span-8"
        />
    
      </div>
    </div>
  );
}
