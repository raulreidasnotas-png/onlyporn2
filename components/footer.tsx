import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-[#FF7A00] flex items-center justify-center">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <span className="text-2xl font-bold text-[#FF7A00]">CreatorHub</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            <Link href="/privacy" className="hover:text-[#FF7A00] transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/terms" className="hover:text-[#FF7A00] transition-colors">
              Termos de Uso
            </Link>
            <Link href="/support" className="hover:text-[#FF7A00] transition-colors">
              Suporte
            </Link>
            <Link href="/creators/apply" className="hover:text-[#FF7A00] transition-colors">
              Torne-se um Criador
            </Link>
            <Link href="/about" className="hover:text-[#FF7A00] transition-colors">
              Sobre Nós
            </Link>
          </nav>

          <div className="text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} CreatorHub. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
