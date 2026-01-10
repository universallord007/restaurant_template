import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="antialiased">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Footer />
    </main>
  );
}