import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { BlogPostMeta } from "@/types";

export default function BlogPostCard({ post }: { post: BlogPostMeta }) {
  return (
    <>
      <span className="text-sm text-muted-foreground">
        {new Date(post.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </span>
      <span className="mx-2 text-muted-foreground">—</span>
      <Link
        href={`/blog/${post.slug}`}
        className="text-lg font-semibold hover:text-primary transition-colors"
      >
        {post.title}
      </Link>
    </>
  );
}
