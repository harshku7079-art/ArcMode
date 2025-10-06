import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ClassCard } from "../../components/Cards";
import { classes } from "../../lib/data";

export default function ClassesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">All classes</h1>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {classes.map((s) => (
            <ClassCard key={s.id} session={s} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}


