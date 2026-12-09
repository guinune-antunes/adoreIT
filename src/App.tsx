import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection, type TelemetryData } from './components/HeroSection';
import { FourFrontsSection, type FrontKey } from './components/FourFrontsSection';
import { TechLabSection } from './components/TechLabSection';
import { SaasShowcaseSection } from './components/SaasShowcaseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [history, setHistory] = useState<TelemetryData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedFront, setSelectedFront] = useState<FrontKey>('sistemas');

  useEffect(() => {
    const es = new EventSource('/api/telemetry/stream');

    es.onopen = () => {
      setIsConnected(true);
    };

    es.addEventListener('telemetry', (event) => {
      try {
        const parsed = JSON.parse((event as MessageEvent).data) as TelemetryData;
        setTelemetry(parsed);
        setIsConnected(true);
        setHistory((prev) => [parsed, ...prev].slice(0, 10));
      } catch {
        // Ignore malformed frame
      }
    });

    es.onerror = () => {
      setIsConnected(false);
    };

    return () => {
      es.close();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030B17] text-slate-100 overflow-x-hidden">
      <Navbar
        apiLatencyMs={telemetry?.apiLatencyMs ?? null}
        isConnected={isConnected}
      />
      <main>
        <HeroSection telemetry={telemetry} />
        <FourFrontsSection onSelectFront={setSelectedFront} />
        <TechLabSection
          telemetry={telemetry}
          history={history}
          selectedFront={selectedFront}
        />
        <SaasShowcaseSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
