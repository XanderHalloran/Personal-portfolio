import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { GithubLogo } from "./icons";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const ProjectCard = ({
  title,
  description,
  image,
  technologies,
  liveUrl,
  githubUrl,
}: ProjectCardProps) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-accent transition-all hover:border-primary/50">
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden bg-accent">
        <Image
          src={image}
          alt={title}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          fill
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-6">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="rounded-full">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-auto">
          {liveUrl && (
            <Button variant="default" className="rounded-full" asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1 h-4 w-4" />
                Live Demo
              </a>
            </Button>
          )}
          {githubUrl && (
            <Button
              variant="outline"
              className="rounded-full shadow-none"
              asChild
            >
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubLogo className="mr-1 h-4 w-4" />
                View Code
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "AI Research Assistant",
      description:
        "An LLM-powered research tool that helps synthesize information from multiple sources, generate summaries, and identify key insights for strategic decision-making.",
      image: "/placeholder.svg",
      technologies: ["Python", "LangChain", "OpenAI", "FastAPI", "React"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Document Intelligence Platform",
      description:
        "An enterprise tool for extracting structured data from unstructured documents using vision models and NLP, reducing manual processing time by 80%.",
      image: "/placeholder.svg",
      technologies: ["Python", "GPT-4 Vision", "PostgreSQL", "Next.js", "AWS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "AI Readiness Assessment Tool",
      description:
        "A diagnostic tool that helps organizations evaluate their AI maturity across data, infrastructure, talent, and governance dimensions.",
      image: "/placeholder.svg",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Prompt Engineering Toolkit",
      description:
        "An open-source collection of prompt templates, evaluation frameworks, and best practices for building reliable LLM applications.",
      image: "/placeholder.svg",
      technologies: ["Python", "Jupyter", "LLM APIs", "Streamlit"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ];

  return (
    <section id="projects" className="relative py-20 px-6">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Side Projects
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Things I&apos;ve Built
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-4 text-lg">
            Exploring ideas through code and shipping useful tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
