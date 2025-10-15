import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Approach from "./pages/Approach";
import Partners from "./pages/Partners";
import Customers from "./pages/Customers";
import Contact from "./pages/Contact";
import EnterpriseArchitecture from "./pages/services/EnterpriseArchitecture";
import DataManagement from "./pages/services/DataManagement";
import ERPSolutions from "./pages/services/ERPSolutions";
import BusinessProcessMining from "./pages/services/BusinessProcessMining";
import CloudMigration from "./pages/services/CloudMigration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen w-full">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/enterprise-architecture" element={<EnterpriseArchitecture />} />
              <Route path="/services/data-management" element={<DataManagement />} />
              <Route path="/services/erp-solutions" element={<ERPSolutions />} />
              <Route path="/services/business-process-mining" element={<BusinessProcessMining />} />
              <Route path="/services/cloud-migration" element={<CloudMigration />} />
              <Route path="/approach" element={<Approach />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/contact" element={<Contact />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
