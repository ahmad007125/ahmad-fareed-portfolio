'use client'

import Image from "next/image"
import { cn } from "@/lib/utils"

type SkillCardProps = {
  title: string
  description: string
  image?: string
  focusAreas?: string[]
  className?: string
}

export default function SkillCard({
  title,
  description,
  image,
  focusAreas,
  className,
}: SkillCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-4 rounded-2xl border border-border/60 bg-card/50 p-6 shadow-sm transition duration-200 hover:border-primary/40 hover:shadow-lg overflow-hidden",
        className
      )}
    >
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          {image && (
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl border border-border/60 bg-body/60">
              <Image
                src={image}
                alt={title}
                width={48}
                height={48}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>

      {focusAreas && focusAreas.length > 0 && (
        <p className="border-t border-border/50 pt-3 text-xs leading-relaxed text-muted-foreground">
          {focusAreas.join(" · ")}
        </p>
      )}
    </div>
  )
}
