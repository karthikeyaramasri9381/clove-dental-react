import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Treatments from './components/Treatments.jsx';
import Testimonials from './components/Testimonials.jsx';
import Safety from './components/Safety.jsx';
import Locations from './components/Locations.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Treatments />
        <Testimonials />
        <Safety />
        <Locations />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
