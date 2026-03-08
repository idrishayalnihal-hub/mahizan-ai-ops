import Link from 'next/link';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="bg-slate-950 text-slate-50 min-h-screen flex">
        <aside className="w-64 border-r border-slate-800 p-6 flex flex-col gap-4">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Mahizan AI OS
          </h1>
          <nav className="mt-8 flex flex-col gap-2">
            <Link href="/" className="hover:text-blue-400 transition-colors">Dashboard</Link>
            <Link href="/tasks" className="hover:text-blue-400 transition-colors">Görevler</Link>
            <div className="mt-4 pt-4 border-t border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Ayarlar
            </div>
            <Link href="/settings/ai-providers" className="hover:text-blue-400 transition-colors">AI Sağlayıcılar</Link>
            <Link href="/settings/agents" className="hover:text-blue-400 transition-colors">Ajan Rolleri</Link>
          </nav>
        </aside>
        <main className="flex-1 p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
