import { AuthShowcase } from '@/features/auth/components/AuthShowcase';
import { LoginForm } from '@/features/auth/components/LoginForm';

const LoginPage = () => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6">
      <div className="grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[24px] border border-border bg-surface lg:grid-cols-2 p-3">
        <section className="flex items-center justify-center bg-panel p-8 sm:p-10 rounded-[24px]">
          <LoginForm />
        </section>

        <section className="hidden items-center justify-center bg-surface p-8 sm:p-10 lg:flex">
          <AuthShowcase />
        </section>
      </div>
    </main>
  );
};

export default LoginPage;
