
import './globals.css'
import Link from 'next/link'
import LogoutButton from '../components/LogoutButton'

export const metadata = { title: 'Sistema de Termos', description: 'Gestão de termos (PDF) sem BD com Vercel Blob' }

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <header className="border-b bg-white">
          <div className="container flex items-center justify-between h-14">
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="font-semibold">Termos</Link>
              <nav className="text-sm text-gray-600 hidden sm:flex gap-4">
                <Link href="/dashboard" className="hover:text-black">Dashboard</Link>
                <Link href="/termos" className="hover:text-black">Lista</Link>
                <Link href="/termos/novo" className="hover:text-black">Novo</Link>
              </nav>
            </div>
            <LogoutButton />
          </div>
        </header>
        <main className="container py-6">{children}</main>
      </body>
    </html>
  )
}
