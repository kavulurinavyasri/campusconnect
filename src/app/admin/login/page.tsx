import { AdminLoginForm } from '@/components/auth/admin-login-form';
import { Shield } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-headline font-bold text-foreground">
            Admin Panel
          </h1>
          <p className="mt-2 text-muted-foreground">
            Content Management for CampusConnect Hub.
          </p>
        </div>
        <AdminLoginForm />
      </div>
       <footer className="absolute bottom-4 text-center text-sm text-muted-foreground">
          For authorized personnel only.
        </footer>
    </main>
  );
}
