import { useEffect } from 'react';
import { useMapStore } from '../stores/mapStore';
import AppHeader from '../components/layout/AppHeader';
import Sidebar from '../components/sidebar/Sidebar';
import InterventionMap from '../components/map/InterventionMap';

export default function DashboardPage() {
  const { load } = useMapStore();
  useEffect(() => { void load(); }, [load]);
  return (
    <div className="flex flex-col h-screen bg-gray-950 overflow-hidden">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 relative flex flex-col overflow-hidden">
          <div className="flex-1 relative">
            <InterventionMap />
            <img
              src="/toroto-logo.svg"
              alt="Toroto"
              className="absolute top-3 right-3 z-[1000] h-10 w-auto opacity-90 pointer-events-none drop-shadow-lg"
            />
          </div>
          <footer className="bg-gray-950/90 border-t border-gray-800 px-4 py-1.5 flex items-center justify-between text-[10px] text-gray-600 shrink-0">
            <span>
              Toroto es una marca registrada · Este proyecto fue desarrollado exclusivamente como prueba técnica de evaluación y no representa un producto oficial de Toroto.
            </span>
            <span className="flex items-center gap-3">
              <span>Elis Arcia</span>
              <a
                href="https://linkedin.com/in/elisarcia"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-400 transition-colors"
              >
                linkedin.com/in/elisarcia
              </a>
              <a
                href="mailto:elis.arcia@gmail.com"
                className="hover:text-gray-400 transition-colors"
              >
                elis.arcia@gmail.com
              </a>
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
