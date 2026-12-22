'use client';

import { usePathname } from 'next/navigation';

export default function ConditionalShell({ navbar, footer, children }) {
  const pathname = usePathname();
  const isAuth = pathname.startsWith('/auth');

  if (isAuth) {
    // Auth page: navbar ar footer chara, kono top padding chara
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      {navbar}
      <main className="pt-16">{children}</main>
      {footer}
    </>
  );
}