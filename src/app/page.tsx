import { Hero } from "../components/Hero";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { BottomNav } from "../components/BottomNav";
import { HomeSections } from "../components/HomeSections";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HomeSections />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
