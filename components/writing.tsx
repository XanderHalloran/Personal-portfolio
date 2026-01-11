import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

interface ArticleCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  url: string;
}

const ArticleCard = ({
  title,
  excerpt,
  date,
  category,
  readTime,
  url,
}: ArticleCardProps) => {
  return (
    <article className="group relative flex flex-col p-6 rounded-xl border border-accent transition-all hover:border-primary/50 hover:bg-accent/50">
      <div className="flex items-center gap-3 mb-3">
        <Badge variant="secondary" className="rounded-full">
          {category}
        </Badge>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="size-3.5" />
          <span>{date}</span>
        </div>
        <span className="text-sm text-muted-foreground">{readTime}</span>
      </div>

      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="text-muted-foreground mb-4 flex-1">{excerpt}</p>

      <Link
        href={url}
        className="inline-flex items-center text-sm font-medium text-primary hover:underline"
      >
        Read more
        <ArrowRight className="ml-1 size-4" />
      </Link>
    </article>
  );
};

const Writing = () => {
  const articles = [
    {
      title: "The Practical Guide to AI Strategy for Non-Technical Leaders",
      excerpt:
        "A framework for evaluating AI opportunities without getting lost in the hype. Learn how to ask the right questions and make informed decisions about AI investments.",
      date: "Jan 2026",
      category: "AI Strategy",
      readTime: "8 min read",
      url: "#",
    },
    {
      title: "Building LLM Applications: Lessons from the Trenches",
      excerpt:
        "What I learned building production LLM applications, from prompt engineering to evaluation frameworks and deployment considerations.",
      date: "Dec 2025",
      category: "Technical",
      readTime: "12 min read",
      url: "#",
    },
    {
      title: "Why Most AI Projects Fail (And How to Avoid It)",
      excerpt:
        "An analysis of common failure patterns in enterprise AI initiatives and practical strategies for improving success rates.",
      date: "Nov 2025",
      category: "AI Strategy",
      readTime: "6 min read",
      url: "#",
    },
  ];

  return (
    <section id="writing" className="relative py-20 px-6">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Writing
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Thoughts & Insights
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-4 text-lg">
            Exploring the intersection of AI, technology, and business strategy
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {articles.map((article, index) => (
            <ArticleCard key={index} {...article} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" className="rounded-full" asChild>
            <Link href="#">
              View All Articles
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Writing;
