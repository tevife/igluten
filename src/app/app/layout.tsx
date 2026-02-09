import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <Header />
      <main id="main-content" className="flex-1 mx-auto max-w-6xl w-full px-4 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
