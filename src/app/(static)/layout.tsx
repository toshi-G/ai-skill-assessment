import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function StaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header user={null} />
      <main className="flex-1 py-8">
        <div className="max-w-3xl mx-auto px-4">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
