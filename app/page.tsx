import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
const EngineeringPlayground = dynamic(() => import('@/components/EngineeringPlayground'));
const DeveloperDesk = dynamic(() => import('@/components/DeveloperDesk'));
const Building = dynamic(() => import('@/components/Building'));
const Experience = dynamic(() => import('@/components/Experience'));
const Achievements = dynamic(() => import('@/components/Achievements'));
const Contact = dynamic(() => import('@/components/Contact'));
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <EngineeringPlayground />
        <DeveloperDesk />
        <Building />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
