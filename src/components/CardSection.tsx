import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const cardsData = [
  { imageUrl: 'https://assistente.app/wp-content/uploads/2025/10/Via-Flow-01.jpg' },
  { imageUrl: 'https://esplay.com.br/wp-content/uploads/2025/10/2.jpg' },
  { imageUrl: 'https://esplay.com.br/wp-content/uploads/2025/10/3.jpg' },
  { imageUrl: 'https://esplay.com.br/wp-content/uploads/2025/10/4.jpg' },
  { imageUrl: 'https://esplay.com.br/wp-content/uploads/2025/10/5.jpg' },
];

const SportCard = ({ imageUrl }: { imageUrl: string }) => (
  <div
    className="relative w-48 h-72 rounded-lg overflow-hidden flex-shrink-0 bg-cover bg-center group transition-all duration-300 transform hover:scale-105 cursor-pointer"
    style={{ backgroundImage: `url(${imageUrl})` }}
  />
);

const CardSection = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const checkArrows = () => {
      const hasLeftScroll = container.scrollLeft > 0;
      const hasRightScroll = container.scrollLeft < container.scrollWidth - container.clientWidth - 1;
      
      setShowLeftArrow(hasLeftScroll);
      setShowRightArrow(hasRightScroll);
    };

    container.addEventListener('scroll', checkArrows);
    checkArrows();

    return () => container.removeEventListener('scroll', checkArrows);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 220; // Largura do card + gap
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-8 px-0 md:px-0 relative w-full">
      <div className="px-4 md:px-8">
        <h2 className="text-2xl font-bold text-white uppercase tracking-wider mb-4 font-bebas">
          Métodos e Técnicas de <span className="inline-block bg-white text-black px-2 py-1 rounded">IA</span>
        </h2>
      </div>
      
      <div 
        className="relative w-full"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {/* Seta esquerda - sempre visível quando há scroll */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className={`absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-200 ${
              isHovering ? 'opacity-100' : 'opacity-70'
            } shadow-lg`}
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Container com scroll ocupando toda a largura */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth cursor-grab active:cursor-grabbing px-4 md:px-8"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          style={{ userSelect: 'none' }}
        >
          {cardsData.map((card, index) => (
            <SportCard key={index} imageUrl={card.imageUrl} />
          ))}
        </div>

        {/* Seta direita - sempre visível quando há scroll */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className={`absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-200 ${
              isHovering ? 'opacity-100' : 'opacity-70'
            } shadow-lg`}
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </section>
  );
};

export default CardSection;