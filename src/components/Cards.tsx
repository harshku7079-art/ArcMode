import type { ClassSession, Trainer } from "../lib/data";
import Link from "next/link";

export function ClassCard({ session }: { session: ClassSession }) {
  const spotsLeft = session.spotsTotal - session.spotsBooked;
  const start = new Date(session.startTimeIso);
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-white/5">
      <div className="text-xs uppercase tracking-wide opacity-70">{session.category}</div>
      <h3 className="text-lg font-semibold mt-1">{session.title}</h3>
      <p className="text-sm opacity-80 mt-1">
        {session.intensity} • {session.durationMinutes} min • {start.toLocaleString()}
      </p>
      <p className="text-sm opacity-80">{session.location}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm opacity-80">{spotsLeft} spots left</span>
        <Link
          href={`/classes/${session.id}`}
          className="px-3 py-1.5 rounded-full text-sm bg-black text-white dark:bg-white dark:text-black"
        >
          View
        </Link>
      </div>
    </div>
  );
}

export function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <div className="rounded-xl border border-black/10 dark:border-white/10 p-4 bg-white/60 dark:bg-white/5">
      <h3 className="text-lg font-semibold">{trainer.name}</h3>
      <p className="text-sm opacity-80">{trainer.specialties.join(" · ")}</p>
      <p className="text-sm opacity-80">⭐ {trainer.rating.toFixed(1)}</p>
      <p className="text-sm mt-2 opacity-80 line-clamp-3">{trainer.bio}</p>
    </div>
  );
}


