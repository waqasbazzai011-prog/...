import Header from './components/Header';
import Hero from './components/Hero';
import MarketSection from './components/MarketSection';
import Features from './components/Features';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <MarketSection />
      <Features />
      <Footer />
    </div>
  );
}
