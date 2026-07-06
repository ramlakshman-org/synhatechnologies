import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

interface ProjectListItemProps {
  id: string;
  title: string;
  tags: string[];
  year: string;
  image: string;
  index: number;
}

export function ProjectListItem({ id, title, tags, year, image, index }: ProjectListItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/work/${id}`}
      className="group block border-b border-separator transition-colors duration-300 hover:bg-secondary/40"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container-wide py-6 md:py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6">

          {/* Index + Title */}
          <div className="flex items-baseline gap-5 flex-1 min-w-0">
            <span className="font-mono text-xs text-muted-foreground/50 shrink-0 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3
              className="font-display font-semibold text-foreground group-hover:text-accent transition-colors duration-300 truncate"
              style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)", letterSpacing: "-0.02em" }}
            >
              {title}
            </h3>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-widest px-3 py-1 border border-separator text-muted-foreground group-hover:border-accent/40 group-hover:text-accent/80 transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Year */}
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              {year}
            </span>

            {/* Arrow */}
            <ArrowUpRight
              size={16}
              className="shrink-0 text-muted-foreground/30 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Hover image — desktop only, positioned relative to row not fixed */}
      <div
        className={`hidden lg:block fixed right-12 top-1/2 -translate-y-1/2 w-72 aspect-[4/3] pointer-events-none z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
          isHovered ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-6 scale-95"
        }`}
        aria-hidden="true"
      >
        <img
          src={image}
          alt=""
          width={288}
          height={216}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    </Link>
  );
}
