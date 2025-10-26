import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Volei from "./pages/Volei";
import Ranking from "./pages/Ranking";
import AulasVolei from "./pages/AulasVolei";
import AulasBeach from "./pages/AulasBeach";
import Cursos from "./pages/Cursos";
import Planos from "./pages/Planos";
import Organizadores from "./pages/Organizadores";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/volei" element={<Volei />} />
          <Route path="/ranking" element={<Ranking />} />
          <Route path="/aulas-volei" element={<AulasVolei />} />
          <Route path="/aulas-beach" element={<AulasBeach />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/planos" element={<Planos />} />
          <Route path="/organizadores" element={<Organizadores />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;