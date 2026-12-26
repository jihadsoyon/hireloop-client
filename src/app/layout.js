

import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import ConditionalShell from '@/components/ConditionalShell';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export default async function RootLayout({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <html lang="en" className='dark'>
      <body>
        <ConditionalShell
          navbar={<Navbar initialUser={session?.user ?? null} />}
          footer={<Footer />}
        >
          {children}
        </ConditionalShell>
      </body>
    </html>
  );
}