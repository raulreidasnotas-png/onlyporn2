import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Users } from "lucide-react"

interface CreatorCardProps {
  id: string
  name: string
  bio: string
  profileImage: string
  location?: string
  subscriberCount: number
  category: string
}

export function CreatorCard({ id, name, bio, profileImage, location, subscriberCount, category }: CreatorCardProps) {
  return (
    <div className="group bg-card rounded-(--radius) border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[#FF7A00] hover:-translate-y-1">
      <Link href={`/creator/${id}`}>
        <div className="aspect-square relative overflow-hidden bg-muted">
          <Image
            src={profileImage || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute top-3 right-3 bg-[#FF7A00] text-white text-xs font-semibold px-3 py-1 rounded-full">
            {category}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/creator/${id}`}>
          <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-[#FF7A00] transition-colors">
            {name}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{bio}</p>

        <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
          {location && (
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{location}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{subscriberCount.toLocaleString()} assinantes</span>
          </div>
        </div>

        <Button
          className="w-full bg-[#FF7A00] hover:bg-[#E66D00] text-white font-medium transition-all duration-300 hover:shadow-lg focus:glow-effect"
          asChild
        >
          <Link href={`/creator/${id}?tab=tiers`}>Assinar</Link>
        </Button>
      </div>
    </div>
  )
}
