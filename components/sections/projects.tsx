import PageSection from "@/components/page-section";
import ProjectCard from "@/components/project-card";
import { projects } from "@/data/constants/projects-data";
import { section } from "@/lib/page-outline";
import { getVisiblePosts } from "@/lib/posts";

// A project's link to a Post is kept only when that Post is in this build. On
// production a Draft has no page, and the link would be a 404.
const Projects = () => {
  const visible = new Set(getVisiblePosts().map((post) => `/blog/${post.slug}`));
  const shown = projects.map((project) => ({
    ...project,
    links: project.links?.filter(
      (link) => !link.href.startsWith("/blog/") || visible.has(link.href),
    ),
  }));

  return (
    <PageSection section={section.projects}>
      <div>
        {shown.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </PageSection>
  );
};

export default Projects;
