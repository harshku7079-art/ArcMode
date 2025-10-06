export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="opacity-80">© {new Date().getFullYear()} ArcMode</p>
        <p className="opacity-70">Train smarter. Move better. Live stronger.</p>
      </div>
    </footer>
  );
}


