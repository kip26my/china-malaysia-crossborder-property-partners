import { ReactNode } from 'react';
import Head from 'next/head';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { LanguageProvider } from '@/lib/i18n';

interface MainLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

const MainLayout = ({ children, title = 'China-Malaysia Crossborder Property Partners', description = 'China-Malaysia Crossborder Property Partners — Your Trusted Entry Advisor for Malaysian Assets' }: MainLayoutProps) => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Head>
          <title>{title} | China-Malaysia Crossborder Property Partners</title>
          <meta name="description" content={description} />
          <meta name="keywords" content="China-Malaysia, Crossborder Property, Malaysia, Industrial Properties, Luxury Villas" />
        </Head>

        <Navbar />

        <main>
          {children}
        </main>

        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default MainLayout; 