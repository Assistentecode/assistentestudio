import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import { cn } from '@/lib/utils';

const Volei = () => {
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
        "flex-1 min-w-0 transition-all duration-300 ease-in-out flex flex-col h-screen",
        isSidebarExpanded ? "md:ml-64" : "md:ml-20"
      )}>
        <Navbar />
        <div className="flex-1 overflow-hidden p-4 md:p-8">
          <iframe
            src="https://esplay.com.br/home-2/"
            title="Vôlei Sub 1.85"
            className="w-full h-full border-0 rounded-lg"
            allowFullScreen
          ></iframe>
        </div>
      </main>
    </div>
  );
};

export default Volei;