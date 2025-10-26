import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { cn } from '@/lib/utils';

const Organizadores = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSidebarExpanded(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex">
      <Sidebar isExpanded={isSidebarExpanded} setIsExpanded={setIsSidebarExpanded} />
      <main className={cn(
        "flex-1 min-w-0 transition-all duration-300 ease-in-out",
        isSidebarExpanded ? "md:ml-64" : "md:ml-20"
      )}>
        <Navbar />
        <div className="p-8">
          <h1 className="text-3xl font-bold text-white">Para Organizadores</h1>
          <p className="text-gray-400 mt-2">Página em planejamento e desenvolvimento.</p>
        </div>
      </main>
    </div>
  );
};

export default Organizadores;