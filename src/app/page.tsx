import Navbar from "@/components/layout/Navbar";
import Hero3D from "@/components/sections/Hero3D";
import About from "@/components/sections/About";

import HowItWorks from "@/components/sections/HowItWorks";
import Stats from "@/components/sections/Stats";
import Pricing from "@/components/sections/Pricing";
import Performance from "@/components/sections/Performance";
import Testimonials from "@/components/sections/Testimonials";

import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import WhoCanUse from "@/components/sections/WhoCanUse";
import AmbassadorPlan from "@/components/sections/AmbassadorPlan";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero3D />

      <WhoCanUse />
      <HowItWorks />
      <Stats />
      <About />
      <Pricing />
      <Performance />
      <AmbassadorPlan />
      <Testimonials />

      <Contact />
      <Footer />
    </main>
  );
}
