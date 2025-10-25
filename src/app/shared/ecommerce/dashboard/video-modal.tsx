'use client';

import ReactPlayer from 'react-player/lazy';

export default function ProfitWidget({
  className,
  videoLink,
}: {
  className?: string;
  videoLink?: string;
}) {
  return (
    <div className="flex h-full items-center bg-black dark:bg-gray-50">
      <ReactPlayer
        url={videoLink}
        controls
        width="100%"
        autplay
        loop
        playing={true}
      />
    </div>
  );
}
