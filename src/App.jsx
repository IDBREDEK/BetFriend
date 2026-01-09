import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import LiveEvents from './components/LiveEvents';
import Analytics from './components/Analytics';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Dashboard />
        <LiveEvents />
        <Analytics />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
