import { classes, trainers } from "../lib/data";
import { ClassCard, TrainerCard } from "./Cards";

const categories = [
  { key: "Strength", color: "#f59e0b" },
  { key: "Cardio", color: "#22c55e" },
  { key: "Yoga", color: "#0ea5e9" },
  { key: "HIIT", color: "#f97316" },
];

export function HomeSections() {
  return (
    <div className="max-w-6xl mx-auto px-4 space-y-10">
      {/* Categories */}
      <section>
        <h2 className="text-xl font-semibold">Categories</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <a key={cat.key} href="/classes" className="rounded-2xl p-4 text-sm font-medium text-black" style={{ background: cat.color }}>
              {cat.key}
            </a>
          ))}
        </div>
      </section>

      {/* Progress */}
      <section>
        <h2 className="text-xl font-semibold">Your progress</h2>
        <div className="mt-4 rounded-2xl p-5 border border-white/15 bg-white/5">
          <p className="text-sm opacity-90">Weekly goal: 4 workouts</p>
          <div className="mt-2 h-2 w-full rounded-full bg-white/10">
            <div className="h-2 rounded-full" style={{ width: "60%", background: "linear-gradient(90deg, var(--accent), var(--accent-3))" }} />
          </div>
          <p className="mt-2 text-sm opacity-80">You’re 60% there. Keep moving!</p>
        </div>
      </section>

      {/* Featured classes */}
      <section>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">Featured classes</h2>
          <a href="/classes" className="text-sm opacity-80 hover:opacity-100">See all</a>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {classes.slice(0, 3).map((s) => (
            <ClassCard key={s.id} session={s} />
          ))}
        </div>
      </section>

      {/* Trainers */}
      <section>
        <h2 className="text-xl font-semibold">Top trainers</h2>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {trainers.slice(0, 6).map((t) => (
            <TrainerCard key={t.id} trainer={t} />
          ))}
        </div>
      </section>
    </div>
  );
}


