import { Send, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const HeroSection = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Mensagem enviada:', message);
      setMessage('');
    }
  };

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
        <p className="mt-4 text-base md:text-lg text-gray-200 font-helvetica-condensed mb-8 max-w-2xl mx-auto leading-relaxed">
          O Assistente Studio guia você do início ao fim com métodos, técnicas,<br />e links de ferramentas que otimizam a produção de imagens e vídeos com a IA.
        </p>
        
        <form onSubmit={handleSubmit} className="mt-8 max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <Sparkles className="text-primary" size={20} />
            </div>
            <Input
              type="text"
              placeholder="Pergunte à IA como criar vídeos incríveis..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="pl-12 pr-24 py-4 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:bg-white/15 focus:border-primary/50 backdrop-blur-sm text-lg"
            />
            <Button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary/90 text-white px-4 py-2 h-10"
            >
              <Send size={18} />
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default HeroSection;