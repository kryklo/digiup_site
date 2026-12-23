import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Cases from './components/Cases';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CookieConsent from './components/CookieConsent';

export default function App() {
  useEffect(() => {
    if (
      !window.matchMedia('(prefers-reduced-motion: no-preference)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('arrive');
          observer.unobserve(entry.target);
        }
      });
    });
    document
      .querySelectorAll('main article, main h2, .panel, #about img')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Cases />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <CookieConsent />
    </>
  );
}
