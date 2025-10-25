'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/sign-in');
  }, [router]);

  return (
    <div className="fixed inset-0 flex h-screen items-center justify-center bg-black">
      <span className="text-white">Loading....</span>
    </div>
  );
}
