import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "./portfolio/Home";
import { Missing, ProjectDetail, Projects } from "./portfolio/Pages";
import { CaseDetail, CaseStudies, ConnectPage, ServiceDetail, ServicesPage } from "./portfolio/WorkPages";
import Logos from "./portfolio/Logos";
import { cases } from "./portfolio/cases";
import ScrollToTop from "./components/ScrollToTop";

// These older pages carry very large images, so they load only when opened.
const BrandPresentation = lazy(() => import("./pages/BrandPresentation.tsx"));
const Collection = lazy(() => import("./pages/Collection.tsx"));

// Old case study links keep working and open the new page.
const Work = () => {
  const { id = "" } = useParams();
  return cases.some((c) => c.id === id) ? <Navigate to={`/case-studies/${id}`} replace /> : <ProjectDetail />;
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
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/:id" element={<CaseDetail />} />
            <Route path="/brand/:id" element={<BrandPresentation />} />
            <Route path="/collection/:id" element={<Collection />} />
            <Route path="/logos" element={<Logos />} />
            <Route path="/contact" element={<ConnectPage />} />
            <Route path="*" element={<Missing />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
