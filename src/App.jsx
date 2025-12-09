import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import DigitalSignage from './components/DigitalSignage';
import MediaProduction from './components/MediaProduction';
import Software from './components/Software';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <DigitalSignage />
        <MediaProduction />
        <Software />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
