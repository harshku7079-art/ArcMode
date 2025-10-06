import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { TrainerCard } from "../../components/Cards";
import { trainers } from "../../lib/data";

export default function TrainersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">Trainers</h1>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {trainers.map((t) => (
            <TrainerCard key={t.id} trainer={t} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}


