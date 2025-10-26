import { Search, Bell } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-background text-white">
       <div className="md:hidden">
        <img 
          src="https://assistente.app/wp-content/uploads/2025/10/Logo-AS-icone-branco.png" 
          alt="Assistente Studio Logo" 
          className="h-8 w-8 rounded-full object-cover"
        />
      </div>
      <div className="relative flex-1 max-w-xs ml-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar..."
          className="w-full bg-secondary border-border rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex items-center ml-4">
        <Bell className="mr-4 cursor-pointer" />
        <img
          src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
          alt="User Avatar"
          className="w-10 h-10 rounded-full cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Navbar;