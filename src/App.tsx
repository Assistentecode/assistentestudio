import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ModelosIA from "./pages/ModelosIA";
import ViaFlow from "./pages/ViaFlow";
import Prompts from "./pages/Prompts";
import CursosMentorias from "./pages/CursosMentorias";
import Planos from "./pages/Planos";
import Assistentes from "./pages/Assistentes";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/modelos-ia" element={<ModelosIA />} />
          <Route path="/via-flow" element={<ViaFlow />} />
          <Route path="/prompts" element={<Prompts />} />
          <Route path="/cursos-mentorias" element={<CursosMentorias />} />
          <Route path="/planos" element={<Planos />} />
          <Route path="/assistentes" element={<Assistentes />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;