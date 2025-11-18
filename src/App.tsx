import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogProvider from "@/Contexts/BlogProvider";
import ContactProvider from "@/Contexts/ContactProvider";
import AuthProvider from '@/Contexts/AuthProvider'; // ✅ Correct path
import ScrollTop from "./components/ScrollTop";
const queryClient = new QueryClient();
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

// Lazy load the pages
const Index = lazy(() => import('./pages/Index'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/SingleBlog'));


const App = () => (

  <GoogleReCaptchaProvider reCaptchaKey="6LcovOgrAAAAAKVtEz-WK8OLpxCruGR2aWgFKVVY">


  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BlogProvider>
        <ContactProvider>
          <AuthProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Navigation />
              <ScrollTop>
                <Suspense fallback={<div className="min-h-screen"></div>}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    {/* <Route path="/cases" element={<CaseStudies />} /> */}
                    {/* <Route path="/case-study/:id" element={<CaseStudyDetail />} /> */}
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms-of-service" element={<TermsOfService />} />
                    {/* <Route path="/newsletter" element={<Newsletter />} /> */}
                    {/* <Route path="/resources" element={<Resources />} /> */}
                    <Route path="/cookie-policy" element={<CookiePolicy />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/pricing" element={<Pricing />} />
                    {/* <Route path="/testimonials" element={<Testimonials />} /> */}
                    <Route path="/blogs" element={<Blog />} />
                    <Route path="/blog/:slug" element={<BlogPost />} />
                    {/* <Route path="/faq" element={<FAQ />} /> */}
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </ScrollTop>
              <Footer />
            </BrowserRouter>
          </AuthProvider>
        </ContactProvider>
      </BlogProvider>
    </TooltipProvider>
  </QueryClientProvider>
  </GoogleReCaptchaProvider>
);

export default App;
