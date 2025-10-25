import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Title, Text } from '@/components/ui/text';
import LaptopImg from '@public/landing-1.png';
import Link from 'next/link';
import { sellerRoutes } from '@/config/routes';
import {
  PiFacebookLogo,
  PiInstagramLogo,
  PiTiktokLogo,
  PiYoutubeLogo,
} from 'react-icons/pi';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Maintenance'),
};

export default function WelcomePage() {
  return (
    <>
      <div className="mb-10 flex grow items-center px-6 xl:mb-0 xl:px-10">
        <div className="mx-auto flex w-full max-w-[1180px] flex-col-reverse items-center justify-between text-center lg:flex-row lg:gap-5 lg:text-start 3xl:max-w-[1520px]">
          <div>
            <Title
              as="h2"
              className="mb-3 text-[22px] font-bold leading-snug sm:text-2xl md:mb-5 md:text-3xl md:leading-snug xl:mb-7 xl:text-4xl xl:leading-normal 2xl:text-[40px] 3xl:text-5xl 3xl:leading-snug"
            >
              Welcome to Naxi LLC <br />
              We are just about to launch soon.
            </Title>
            <Text className="mb-6 max-w-[612px] text-sm leading-loose text-gray-500 md:mb-8 xl:mb-10 xl:text-base xl:leading-loose">
              We have been spending long hours to launch all features with full
              inventory on our website. Soon we will{' '}
              <br className="hidden sm:inline-block lg:hidden" /> enable all our
              features and get you notify. please do follow us on social media
              to get latest update.
            </Text>
            <div className="mt-8 flex flex-col justify-center gap-4 lg:flex-row lg:justify-start xl:gap-6">
              <Link href={sellerRoutes.settings.profile}>
                <Button
                  color="primary"
                  size="lg"
                  className="h-12 px-4 xl:h-14 xl:px-6"
                >
                  Go To My Profile
                </Button>
              </Link>

              {/* <Button
                            size="lg"
                            variant="outline"
                            className="h-12 px-4 xl:h-14 xl:px-6"
                        >
                            User Guide
                        </Button> */}
            </div>
          </div>
          <div className="relative">
            <Image
              src={LaptopImg}
              alt="coming-soon"
              className="aspect-[632/690] max-w-[256px] sm:max-w-xs lg:max-w-lg 2xl:max-w-xl 3xl:max-w-[632px]"
            />
            {/* <Image
                            src={MobileImg}
                            alt="coming-soon"
                            className="absolute left-0 top-1/2 z-10 aspect-[275/390] max-w-[100px] -translate-y-1/2 lg:max-w-[210px]"
                        /> */}
            <div className="mx-auto h-20 w-32 bg-gray-1000/50 blur-[57px] [transform:rotateX(80deg)]"></div>
            <div className="absolute bottom-10 left-3 mx-auto h-20 w-32 bg-gray-1000/50 blur-[57px] [transform:rotateX(80deg)] lg:left-7"></div>
          </div>
        </div>
      </div>

      <SocialLinks />
    </>
  );
}

const socialLinks = [
  {
    title: 'Facebook',
    link: 'https://www.facebook.com/people/Naxiae/61554021314577/',
    icon: <PiFacebookLogo className="h-auto w-4" />,
  },

  {
    title: 'Instagram',
    link: 'https://www.instagram.com/naxi.ae/',
    icon: <PiInstagramLogo className="h-auto w-4" />,
  },
  {
    title: 'TikTok',
    link: 'https://www.tiktok.com/@naxi.aee',
    icon: <PiTiktokLogo className="h-auto w-4" />,
  },
  {
    title: 'Youtube',
    link: '#',
    icon: <PiYoutubeLogo className="h-auto w-4" />,
  },
];
function SocialLinks() {
  return (
    <div className="flex items-center justify-center sm:m-10 [&>a>svg]:w-8 xl:[&>a>svg]:w-10">
      {socialLinks.map((item) => (
        <a
          key={item.title}
          href={item.link}
          title={item.title}
          target="_blank"
          className="mx-2 transition-opacity hover:opacity-80 xl:mx-2.5"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
