"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function FloatingCTA() {
  return (
    <Link href="/signup">
      <Button
        size="lg"
        className="fixed bottom-8 right-8 z-40 bg-[#FF7A00] hover:bg-[#E66D00] text-white shadow-2xl rounded-full px-6 py-6 glow-effect transition-all duration-300 hover:scale-110"
      >
        <span className="font-semibold mr-2">Começar Agora</span>
        <ArrowRight size={20} />
      </Button>
    </Link>
  )
}
