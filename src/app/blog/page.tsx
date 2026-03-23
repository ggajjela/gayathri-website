import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogPostCard from "@/components/ui/BlogPostCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on data science, programming, machine learning, and lessons learned.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        title="Blog"
        subtitle="Writing about data science, programming, and everything in between"
      />
      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No posts yet. Check back soon!
        </p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.slug}>
              <BlogPostCard post={post} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
