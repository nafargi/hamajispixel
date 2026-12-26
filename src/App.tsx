import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./portfolio/Home";
import { ContactPage, Missing, ProjectDetail, Projects } from "./portfolio/Pages";
import { projects } from "./portfolio/data";
import ScrollToTop from "./components/ScrollToTop";

// The case studies carry very large images, so they load only when opened.
const CaseStudy = lazy(() => import("./pages/CaseStudy.tsx"));
const BrandPresentation = lazy(() => import("./pages/BrandPresentation.tsx"));
const Collection = lazy(() => import("./pages/Collection.tsx"));
const LogoArchive = lazy(() => import("./pages/LogoArchive.tsx"));

const oldCaseStudies = ["axerio", "questify_ai", "onyxium", "open_session", "sunzenith", "daphne_Hecko"];
const Work = () => {
  const { id = "" } = useParams();
  return !projects.some((p) => p.id === id) && oldCaseStudies.includes(id) ? <CaseStudy /> : <ProjectDetail />;
};

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/work/:id" element={<Work />} />
            <Route path="/brand/:id" element={<BrandPresentation />} />
            <Route path="/collection/:id" element={<Collection />} />
            <Route path="/logos" element={<LogoArchive />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Missing />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
