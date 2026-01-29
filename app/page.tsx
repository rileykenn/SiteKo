import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { WebPresence } from "@/components/sections/WebPresence";
import { AICommunication } from "@/components/sections/AICommunication";
import { LocalGrowth } from "@/components/sections/LocalGrowth";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden selection:bg-aurora-purple/30 selection:text-aurora-purple">
      <Navbar />
      <Hero />
      <WebPresence />
      <AICommunication />
      <LocalGrowth />
      <CTA />
      <Footer />
    </main>
  );
}
