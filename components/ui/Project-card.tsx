import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  tags: string[]
  href: string
  className?: string
}

export function ProjectCard({ title, description, imageUrl, imageAlt, tags, href, className }: ProjectCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group block overflow-hidden rounded-lg bg-card transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageUrl || ""}
          alt={imageAlt || ""}
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105 rounded-md"
        />
      </div>

      <div className="p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full border"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </Link>
  )
}
