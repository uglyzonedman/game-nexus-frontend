import { Suspense } from 'react';
import { OtpForm } from '@/features/auth/components/OtpForm';

const OtpPage = () => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6">
      <Suspense
        fallback={
          <div className="h-[420px] w-full max-w-[480px] animate-pulse rounded-[24px] border border-border bg-surface" />
        }
      >
        <OtpForm />
      </Suspense>
    </main>
  );
};

export default OtpPage;
