import { NextPage } from 'next';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CaseStudies from '../components/CaseStudies';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';
import MainLayout from '../components/layouts/MainLayout';

const HomePage: NextPage = () => {
  return (
    <MainLayout
      title="中马跨境房地产伙伴 | China-Malaysia Crossborder Property Partners"
      description="专注为中国企业提供工厂、工业用地与高端别墅的甄选、交易及落地服务。"
    >
      <div className="min-h-screen bg-white">
        <Head>
          <title>中马跨境房地产伙伴 | China-Malaysia Crossborder Property Partners</title>
          <meta name="description" content="专注为中国企业提供工厂、工业用地与高端别墅的甄选、交易及落地服务。" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <Navbar />
        
        <main>
          <Hero />
          <Features />
          <CaseStudies />
          <Testimonials />
          <CtaSection />
        </main>

      </div>
    </MainLayout>
  );
};

export default HomePage;
