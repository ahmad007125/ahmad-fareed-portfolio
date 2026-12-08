import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { PortfolioProject } from "@/app/lib/portfolio"

type PortfolioCardProps = {
  project: PortfolioProject
  index: number
}

const categoryLabels: Record<PortfolioProject["category"], string> = {
  web: "Web Design & Dev",
  graphic: "Graphic Design",
  caricature: "Caricature & Digital Art",
}

export function PortfolioCard({ project, index }: PortfolioCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col items-stretch gap-8 rounded-3xl border border-border/60 bg-card/50 p-6 shadow-sm transition duration-200 hover:border-primary/40 hover:shadow-lg md:flex-row md:p-8",
        index % 2 !== 0 && "md:flex-row-reverse"
      )}
    >
      <div className="flex w-full max-w-full flex-1 flex-col justify-between gap-6 px-2 md:max-w-[50%] md:px-6 lg:px-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="text-primary">{categoryLabels[project.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{project.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.summary}
          </p>
        </div>

        <div className="space-y-5">
          <p className="text-xs font-medium text-muted-foreground">
            {project.services.slice(0, 4).join(" · ")}
            {project.services.length > 4 ? ` · +${project.services.length - 4} more` : ""}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild className="w-max rounded-full">
              <Link href={`/portfolio/${project.slug}`}>View Case Study</Link>
            </Button>
            {project.liveLink ? (
              <Button variant="outline" asChild className="w-max rounded-full">
                <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                  Visit Website
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            ) : (
              <Button variant="outline" asChild className="w-max rounded-full">
                <Link href={`/contact?service=${encodeURIComponent(categoryLabels[project.category])}`}>
                  Request Similar Work
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      <Card className="relative flex w-full flex-1 overflow-hidden rounded-2xl border border-border/70 bg-background/40 !py-0">
        <Link
          href={`/portfolio/${project.slug}`}
          className="relative block h-[280px] w-full overflow-hidden md:h-full min-h-[280px]"
          aria-label={`View ${project.title}`}
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 540px, 100vw"
          />
        </Link>
      </Card>
    </article>
  )
}
