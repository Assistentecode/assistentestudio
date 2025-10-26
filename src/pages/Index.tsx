import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CardSection from '@/components/CardSection';
import { cn } from '@/lib/utils';

const Index = () => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSidebarExpanded(false);
    }, 10000); // 10 seconds

    return () => clearTimeout(timer); // Cleanup the timer
  }, []);

  return (
    <div className="min-h-screen flex">
      <Sidebar isExpanded={isSidebarExpanded} setIsExpanded={setIsSidebarExpanded} />
      <main className={cn(
        "flex-1 min-w-0 transition-all duration-300 ease-in-out",
        isSidebarExpanded ? "md:ml-64" : "md:ml-20"
      )}>
        <Navbar />
        <HeroSection />
        <CardSection />
      </main>
    </div>
  );
};

export default Index;