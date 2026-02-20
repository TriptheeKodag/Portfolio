import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import SmoothScroll from '@/components/animations/SmoothScroll';
import ScrollToTop from '@/components/animations/ScrollToTop';

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollToTop />
      <main>
        <ScrollProgress />
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
