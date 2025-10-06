"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string; icon: JSX.Element };

function IconHome() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5z" fill="currentColor"/>
    </svg>
  );
}

function IconWorkout() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M7 7h2v10H7V7zm8 0h2v10h-2V7zM3 10h2v4H3v-4zm16 0h2v4h-2v-4z" fill="currentColor"/>
    </svg>
  );
}

function IconCommunity() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-7 9a7 7 0 0 1 14 0H5z" fill="currentColor"/>
    </svg>
  );
}

function IconProfile() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm-8 9a8 8 0 0 1 16 0H4z" fill="currentColor"/>
    </svg>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  const items: Item[] = [
    { href: "/", label: "Home", icon: <IconHome /> },
    { href: "/classes", label: "Workouts", icon: <IconWorkout /> },
    { href: "/trainers", label: "Community", icon: <IconCommunity /> },
    { href: "/profile", label: "Profile", icon: <IconProfile /> },
  ];
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden">
      <div className="mx-auto max-w-xl px-4 pb-6">
        <div className="rounded-2xl border border-white/15 bg-black/60 backdrop-blur supports-[backdrop-filter]:bg-black/50 dark:bg-white/10 text-white">
          <ul className="grid grid-cols-4">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link href={item.href} className="flex flex-col items-center py-3">
                    <span className={`${active ? "text-[color:var(--accent)]" : "opacity-85"}`}>{item.icon}</span>
                    <span className={`text-[10px] mt-1 ${active ? "text-[color:var(--accent)]" : "opacity-85"}`}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}


