import { Home, Play, BookOpen, Crown, User, MessageSquare, Grid3X3, Brain, Bot } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isExpanded: boolean;
  setIsExpanded: (isExpanded: boolean) => void;
}

const Sidebar = ({ isExpanded, setIsExpanded }: SidebarProps) => {
  const location = useLocation();

  const menuItems = [
    { icon: <Home size={20} />, name: 'Home', path: '/' },
    { icon: <Play size={20} />, name: 'Via Flow', path: '/via-flow' },
    { icon: <MessageSquare size={20} />, name: 'Prompts', path: '/prompts' },
    { icon: <Bot size={20} />, name: 'Assistentes', path: '/assistentes' },
    { icon: <Brain size={20} />, name: 'Modelos de IA', path: '/modelos-ia' },
    { icon: <BookOpen size={20} />, name: 'Cursos e mentorias', path: '/cursos-mentorias' },
    { icon: <Crown size={20} />, name: 'Planos', path: '/planos' },
  ];

  const logoOpen = "https://assistente.app/wp-content/uploads/2025/10/Logo-Assistente-Studio-Branco.png";
  const logoClosed = "https://assistente.app/wp-content/uploads/2025/10/Logo-AS-icone-branco.png";

  return (
    <aside
      className={cn(
        "bg-secondary text-white p-4 fixed h-full hidden md:flex flex-col transition-all duration-300 ease-in-out z-20",
        isExpanded ? "w-64" : "w-20 items-center"
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="mb-10 h-10 flex items-center justify-center">
        <Link to="/">
          <img 
            src={isExpanded ? logoOpen : logoClosed} 
            alt="Assistente Studio Logo" 
            className={cn(
              "transition-all duration-300", 
              isExpanded ? "h-8" : "h-10 w-10 rounded-full object-cover"
            )}
          />
        </Link>
      </div>
      
      <nav className="flex-1">
        <ul>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name} className="mb-4">
                <Link
                  to={item.path}
                  className={cn(
                    "flex items-center p-2 rounded-lg hover:bg-white/10 transition-colors duration-200",
                    !isExpanded && "justify-center",
                    isActive ? "border-l-4 border-primary" : "border-l-4 border-transparent"
                  )}
                >
                  {item.icon}
                  <span className={cn(
                    "ml-4 font-medium whitespace-nowrap overflow-hidden transition-all duration-200",
                    isExpanded ? "w-full opacity-100" : "w-0 opacity-0"
                  )}>
                    {item.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {/* Ícone de login no canto inferior */}
      <div className="border-t border-white/10 pt-4">
        <Link
          to="/login"
          className={cn(
            "flex items-center p-2 rounded-lg hover:bg-white/10 transition-colors duration-200",
            !isExpanded && "justify-center"
          )}
        >
          <User size={20} />
          <span className={cn(
            "ml-4 font-medium whitespace-nowrap overflow-hidden transition-all duration-200",
            isExpanded ? "w-full opacity-100" : "w-0 opacity-0"
          )}>
            Login
          </span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;