import { Navbar } from "../../../components/Navbar";
import { Footer } from "../../../components/Footer";
import { BookingButton } from "../../../components/BookingButton";
import { getClassById, getTrainerById } from "../../../lib/data";

type Props = { params: Promise<{ id: string }> };

export default async function ClassDetailPage({ params }: Props) {
  const { id } = await params;
  const session = getClassById(id);
  if (!session) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
          <p>Class not found.</p>
        </main>
        <Footer />
      </div>
    );
  }
  const trainer = getTrainerById(session.trainerId);
  const start = new Date(session.startTimeIso);
  const spotsLeft = session.spotsTotal - session.spotsBooked;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">{session.title}</h1>
        <p className="opacity-80 mt-1">
          {session.category} • {session.intensity} • {session.durationMinutes} min
        </p>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-xl border border-black/10 dark:border-white/10 p-4">
            <p>
              Starts: <span className="opacity-80">{start.toLocaleString()}</span>
            </p>
            <p>
              Location: <span className="opacity-80">{session.location}</span>
            </p>
            <p>
              Trainer: <span className="opacity-80">{trainer?.name ?? "TBA"}</span>
            </p>
            <p className="mt-2 opacity-80">{spotsLeft} spots left</p>
          </div>
          <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 h-max">
            <BookingButton session={session} user={{ name: "Guest", email: "guest@example.com" }} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


