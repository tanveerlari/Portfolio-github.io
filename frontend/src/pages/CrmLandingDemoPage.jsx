import { useEffect, useState } from 'react';
import Header from '../components/CrmLandingPage/components/landing/Header';
import Hero from '../components/CrmLandingPage/components/landing/Hero';
import About from '../components/CrmLandingPage/components/landing/About';
import Features from '../components/CrmLandingPage/components/landing/Features';
import Steps from '../components/CrmLandingPage/components/landing/Steps';
import Testimonials from '../components/CrmLandingPage/components/landing/Testimonials';
import Footer from '../components/CrmLandingPage/components/landing/footer';
import ContactModal from '../components/CrmLandingPage/components/landing/ContactModal';
import { ContactModalProvider } from '../components/CrmLandingPage/components/landing/ContactModalContext';
import CursorGlow from '../components/CrmLandingPage/components/landing/CursorGlow';

export default function CrmLandingDemoPage() {
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(!mounted) return <div style={{minHeight:'100vh',background:'#fff'}} />;
  return (
    <ContactModalProvider>
      <div className="crm-demo bg-white text-slate-900" style={{minHeight:'100vh'}}>
        <CursorGlow />
        <main>
          <Header />
          <Hero />
          <About />
          <Features />
          <Steps />
          <Testimonials />
          <Footer />
        </main>
        <ContactModal />
      </div>
    </ContactModalProvider>
  );
}
