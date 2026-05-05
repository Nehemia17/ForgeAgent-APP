import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Agents from "@/components/Agents";
import Pipeline from "@/components/Pipeline";
import Metrics from "@/components/Metrics";
import Infrastructure from "@/components/Infrastructure";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Agents />
      <Pipeline />
      <Metrics />
      <Infrastructure />
      <Footer />
    </main>
  );
}
