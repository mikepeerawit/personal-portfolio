import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/data/types";

const ProjectCard = ({ title, description, tags, links, year }: Project) => {
  return (
    <div className="mb-12 last:mb-0">
      <div className="flex flex-wrap items-baseline justify-between mb-1 gap-2">
        <h3 className="text-lg font-medium">{title}</h3>
        {year && <div className="text-sm text-muted-foreground">{year}</div>}
      </div>
      <p className="text-muted-foreground">{description}</p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="text-xs px-2 py-0.5 border-muted-foreground/20 text-muted-foreground"
          >
            {tag}
          </Badge>
        ))}
      </div>
      {links && links.length > 0 && (
        <div className="flex gap-4 mt-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors"
            >
              {link.label} →
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
