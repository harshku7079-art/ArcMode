export function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 pt-10 pb-8">
      <div className="rounded-2xl p-8 md:p-12 bg-gradient-to-br from-[#0ea5e9] via-[#6366f1] to-[#22c55e] text-white">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">ArcMode</h1>
        <p className="mt-3 max-w-2xl text-white/90">
          Premium group fitness and personal training—HIIT, Yoga, Strength, and
          more. Book sessions, track progress, and move with the best trainers.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="/classes" className="px-4 py-2 rounded-full bg-white text-black font-medium">
            Explore Classes
          </a>
          <a href="/trainers" className="px-4 py-2 rounded-full bg-black/20 border border-white/30 font-medium">
            Meet Trainers
          </a>
        </div>
      </div>
    </section>
  );
}


