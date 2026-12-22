import ConditionalShell from '@/components/ConditionalShell';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConditionalShell navbar={<Navbar />} footer={<Footer />}>
          {children}
        </ConditionalShell>
      </body>
    </html>
  );
}