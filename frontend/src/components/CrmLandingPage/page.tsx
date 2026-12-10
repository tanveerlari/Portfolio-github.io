import Header from "./components/landing/Header";
import Hero from "./components/landing/Hero";
import Features from "./components/landing/Features";
import Steps from "./components/landing/Steps"; 
import Testimonials from "./components/landing/Testimonials";
import About from "./components/landing/About";
import Footer from "./components/landing/footer";

import "./globals.css";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About /> 
      <Features />
      <Steps />
      <Testimonials />
      <Footer />
    </main>
  );
}