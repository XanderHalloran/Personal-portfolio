import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Calendar } from "lucide-react";

interface BlogPost {
  title: string;
  description: string;
  link: string;
  pubDate: string;
  categories?: string[];
}

interface BlogPostCardProps {
  post: BlogPost;
}

const BlogPostCard = ({ post }: BlogPostCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <article className="p-6 rounded-2xl border bg-card hover:shadow-lg transition-all group">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="size-4" />
          <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time>
        </div>
        {post.categories && post.categories.length > 0 && (
          <Badge variant="secondary" className="rounded-full">
            {post.categories[0]}
          </Badge>
        )}
      </div>
      <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
        {post.title}
      </h3>
      <p className="text-muted-foreground mb-4 line-clamp-2">
        {post.description}
      </p>
      <Button
        variant="ghost"
        className="p-0 h-auto hover:bg-transparent group/btn"
        asChild
      >
        <a href={post.link} target="_blank" rel="noopener noreferrer">
          Read More{" "}
          <ArrowUpRight className="ml-1 size-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
        </a>
      </Button>
    </article>
  );
};

const Blog = () => {
  // TODO: Replace these placeholder posts with your actual Substack posts
  // You can fetch from your Substack RSS feed: https://YOUR_SUBSTACK_USERNAME.substack.com/feed
  // For dynamic fetching, create an API route that parses the RSS feed server-side
  const posts: BlogPost[] = [
    {
      title: "Getting Started with Machine Learning",
      description:
        "A comprehensive guide to understanding the fundamentals of machine learning and how to apply them to real-world problems.",
      link: "https://YOUR_SUBSTACK_USERNAME.substack.com/p/getting-started-with-ml",
      pubDate: new Date().toISOString(),
      categories: ["AI", "Tutorial"],
    },
    {
      title: "Building Production-Ready Data Pipelines",
      description:
        "Learn best practices for designing and implementing robust data pipelines that scale with your business needs.",
      link: "https://YOUR_SUBSTACK_USERNAME.substack.com/p/data-pipelines",
      pubDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      categories: ["Data Engineering"],
    },
    {
      title: "The Future of AI in Business",
      description:
        "Exploring how artificial intelligence is transforming industries and creating new opportunities for innovation.",
      link: "https://YOUR_SUBSTACK_USERNAME.substack.com/p/future-of-ai",
      pubDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      categories: ["AI", "Business"],
    },
  ];

  return (
    <section id="blog" className="relative py-20 px-6">
      <div className="max-w-screen-md mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Blog
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Latest Insights
          </h2>
          <p className="text-muted-foreground mt-2 sm:mt-4 text-lg">
            Thoughts on AI, data, and building intelligent systems
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          {posts.map((post, index) => (
            <BlogPostCard key={index} post={post} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" className="rounded-full" asChild>
            <a
              href="https://YOUR_SUBSTACK_USERNAME.substack.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              View All Posts <ArrowUpRight className="ml-2 size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Blog;
