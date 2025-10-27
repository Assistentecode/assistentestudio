import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section
      className="relative h-[60vh] bg-cover bg-center text-white flex items-center"
      style={{ backgroundImage: "url('https://assistente.app/wp-content/uploads/2025/10/Homem-na-chuva-01.jpg')" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <div className="relative z-10 p-8 md:p-16 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-normal uppercase tracking-normal font-helvetica-condensed leading-tight">
          Vôlei por categorias de altura
        </h1>
        <p className="mt-4 text-lg text-gray-300 font-helvetica-condensed">
          Descubra aulas, cursos e mentorias exclusivas para atletas de todas as alturas. Eleve seu jogo para o próximo nível.
        </p>
        <div className="mt-8 flex gap-4">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground py-3 px-6 rounded-lg flex items-center text-lg font-helvetica-condensed">
            <Play className="mr-2" />
            Assistir
          </Button>
          <Button variant="secondary" className="bg-gray-300 hover:bg-gray-400 text-black py-3 px-6 rounded-lg text-lg font-helvetica-condensed">
            Mais informações
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;