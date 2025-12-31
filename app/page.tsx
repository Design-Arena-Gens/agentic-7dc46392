import { DoctorSearch } from "@/components/DoctorSearch";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <DoctorSearch />
      <footer className="mt-auto border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} PulseFinder. All rights reserved.</p>
          <nav className="flex flex-wrap gap-4">
            <a href="#privacy" className="transition hover:text-brand-sky-600">
              Privacy
            </a>
            <a href="#terms" className="transition hover:text-brand-sky-600">
              Terms
            </a>
            <a href="#contact" className="transition hover:text-brand-sky-600">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
