import { Send, Sparkles, ChevronRight, Type, Image, Video, Music } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const HeroSection = () => {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = [
    "Como criar vídeos realistas com IA?",
    "Quais as melhores ferramentas para edição de imagens?",
    "Como otimizar meu fluxo de produção com IA?"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Mensagem enviada:', message);
      setMessage('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleFocus = () => {
    setIsFocused(true);
    setShowSuggestions(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
    // Pequeno delay para permitir clique nas sugestões
    setTimeout(() => setShowSuggestions(false), 200);
  };

  // Fechar sugestões ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section
      className="relative h-[84vh] bg-cover bg-center text-white flex items-center justify-center"
      style={{ backgroundImage: "url('https://assistente.app/wp-content/uploads/2025/10/H-01.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-8 md:p-16 max-w-4xl mx-auto text-center">
        <h1 className="text-[1.4rem] md:text-[2.5rem] font-bold uppercase tracking-tight font-helvetica-condensed mb-6 leading-tight">
          <span className="block md:hidden">
            A revolução das imagens<br />e vídeos com IA<br />já é uma realidade!
          </span>
          <span className="hidden md:block">
            A revolução das imagens e vídeos<br />com IA já é uma realidade!
          </span>
        </h1>
        
        {/* Ícones ilustrativos */}
        <div className="flex justify-center items-center gap-6 md:gap-8 mb-6">
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-500 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-600 transition-colors duration-200 shadow-lg">
              <Type size={24} className="text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-300 font-medium">Texto</span>
          </div>
          
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-green-500 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-600 transition-colors duration-200 shadow-lg">
              <Image size={24} className="text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-300 font-medium">Imagem</span>
          </div>
          
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-red-500 rounded-lg flex items-center justify-center mb-2 group-hover:bg-red-600 transition-colors duration-200 shadow-lg">
              <Video size={24} className="text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-300 font-medium">Vídeo</span>
          </div>
          
          <div className="flex flex-col items-center group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-purple-500 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-600 transition-colors duration-200 shadow-lg">
              <Music size={24} className="text-white" />
            </div>
            <span className="text-xs md:text-sm text-gray-300 font-medium">Áudio</span>
          </div>
        </div>
        
        <p className="mt-4 text-base md:text-lg text-gray-200 font-helvetica-condensed mb-8 max-w-2xl mx-auto leading-relaxed">
          O Assistente Studio guia você do início ao fim com métodos, técnicas,<br />e links de ferramentas que otimizam a produção de imagens e vídeos com a IA.
        </p>
        
        <div className="mt-8 max-w-2xl mx-auto relative">
          <form onSubmit={handleSubmit}>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                <Sparkles className={isFocused ? "text-primary" : "text-primary/80"} size={20} />
              </div>
              <Input
                ref={inputRef}
                type="text"
                placeholder="Pergunte à IA como criar vídeos incríveis..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className={cn(
                  "pl-12 pr-24 py-4 text-lg transition-all duration-300",
                  isFocused 
                    ? "bg-white text-gray-900 border-white placeholder:text-gray-500 shadow-xl" 
                    : "bg-white/30 border-white/40 text-white placeholder:text-gray-300 focus:bg-white/40 focus:border-primary/60 backdrop-blur-sm"
                )}
              />
              <Button
                type="submit"
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 h-10 transition-all duration-300",
                  isFocused 
                    ? "bg-primary hover:bg-primary/90 text-white" 
                    : "bg-primary hover:bg-primary/90 text-white"
                )}
              >
                <Send size={18} />
              </Button>
            </div>
          </form>

          {/* Sugestões dinâmicas */}
          {showSuggestions && !message && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-2xl overflow-hidden z-50 animate-in slide-in-from-top-2 duration-200">
              <div className="p-2">
                <p className="text-xs text-gray-500 font-medium px-3 py-2">Sugestões populares:</p>
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-150 flex items-center justify-between group"
                  >
                    <span>{suggestion}</span>
                    <ChevronRight size={16} className="text-gray-400 group-hover:text-primary transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;