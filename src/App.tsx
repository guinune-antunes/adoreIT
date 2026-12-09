import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection, type TelemetryData } from './components/HeroSection';
import { FourFrontsSection, type FrontKey } from './components/FourFrontsSection';
import { TechLabSection } from './components/TechLabSection';
import { SaasShowcaseSection } from './components/SaasShowcaseSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { subscribeTelemetry } from './lib/apiClient';

export function App() {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [history, setHistory] = useState<TelemetryData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedFront, setSelectedFront] = useState<FrontKey>('sistemas');

  useEffect(() => {
    return subscribeTelemetry(
      (parsed) => {
        setTelemetry(parsed);
        setHistory((prev) => [parsed, ...prev].slice(0, 10));
      },
      setIsConnected
    );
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
