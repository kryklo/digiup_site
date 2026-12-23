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
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Cases />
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
