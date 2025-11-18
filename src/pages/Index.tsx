import { lazy, Suspense } from "react";
import Hero from "@/components/Hero";

const Services = lazy(() => import("@/components/Services"));
const Testimonials = lazy(() => import("@/components/Testimonials"));


const Index = () => {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Suspense fallback={<div>Loading...</div>}>
          <Services />
          <Testimonials />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
