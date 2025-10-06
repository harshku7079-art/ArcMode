import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <div className="mt-6 rounded-xl border border-black/10 dark:border-white/10 p-4">
          <p className="opacity-80">Signed in as Guest</p>
          <p className="opacity-80">Email: guest@example.com</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}


