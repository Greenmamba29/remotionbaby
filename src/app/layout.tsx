import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'DiscoverMake - Order Software Like You Order Food',
  description: 'The DoorDash for custom software. Browse, order, and track custom-built software from vetted engineers. Web apps, mobile apps, APIs, automations, AI tools and more - delivered fast.',
  keywords: ['software development', 'custom software', 'on-demand software', 'software marketplace', 'hire developers'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
