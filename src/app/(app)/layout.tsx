import Nav from '@/components/Nav';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-glacier text-twilight">
      <Nav />
      <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
    </div>
  );
}
