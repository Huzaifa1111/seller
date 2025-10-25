'use client';

import Header from '@/dashboard-layout/header';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { PiHouseLineBold } from 'react-icons/pi';
import { Title } from '@/components/ui/text';

// images and icons
import NotFoundImg from '@public/not-found.png';
import { sellerRoutes } from '@/config/routes';

export default function NotFoundPage() {
  const { push } = useRouter();
  return (
    <div>
      <Header />
      <div className="mt-10 flex grow items-center px-6 xl:px-10">
        <div className="mx-auto text-center">
          <Image
            src={NotFoundImg}
            alt="not found"
            className="mx-auto mb-8 aspect-[360/326] max-w-[256px] xs:max-w-[370px] lg:mb-12 2xl:mb-16"
          />
          <Title
            as="h1"
            className="text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl"
          >
            Sorry, the page not found
          </Title>
          <Button
            color="primary"
            size="xl"
            className="mt-8 h-12 px-4 xl:h-14 xl:px-6"
            onClick={() => push(sellerRoutes?.dashboard)}
          >
            <PiHouseLineBold className="mr-1.5 text-lg" />
            Back to home
          </Button>
        </div>
      </div>
    </div>
  );
}
