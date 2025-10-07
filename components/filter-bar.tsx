"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = ["Todos", "Popular", "Novos", "Em Alta", "Fotos", "Vídeos", "Lives", "Premium", "Fitness", "Cosplay"]

interface FilterBarProps {
  onFilterChange?: (category: string) => void
}

export function FilterBar({ onFilterChange }: FilterBarProps) {
  const [activeFilter, setActiveFilter] = useState("Todos")

  const handleFilterClick = (category: string) => {
    setActiveFilter(category)
    onFilterChange?.(category)
  }

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <Button
          key={category}
          variant={activeFilter === category ? "default" : "outline"}
          size="sm"
          onClick={() => handleFilterClick(category)}
          className={
            activeFilter === category
              ? "bg-[#FF7A00] hover:bg-[#E66D00] text-white border-[#FF7A00] whitespace-nowrap"
              : "whitespace-nowrap hover:border-[#FF7A00] hover:text-[#FF7A00]"
          }
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
