import StatsPanel from './StatsPanel';
import FilterPanel from './FilterPanel';
import NearbyPanel from './NearbyPanel';
import AiChat from './AiChat';

export default function Sidebar() {
  return (
    <aside className="w-80 flex flex-col bg-gray-900 border-r border-gray-800 overflow-hidden shrink-0">
      <StatsPanel />
      <FilterPanel />
      <NearbyPanel />
      <AiChat />
    </aside>
  );
}
