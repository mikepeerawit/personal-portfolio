import Link from "next/link";
import PageSection from "@/components/page-section";
import PostMeta from "@/components/blog/post-meta";
import { toPostSummary } from "@/lib/post";
import { getVisiblePosts } from "@/lib/posts";
import { section } from "@/lib/page-outline";

const SHOWN = 3;

// The newest Posts, straight under the hero: the blog is the part of the site
// that changes, so it is the first thing a returning visitor sees.
const RecentWriting = () => {
  const posts = getVisiblePosts().slice(0, SHOWN).map(toPostSummary);

  return (
    <PageSection section={section.writing}>
      {posts.length === 0 ? (
        <p className="text-muted-foreground">
          The first post is on its way. In the meantime, the{" "}
          <Link href="/blog" className="underline underline-offset-4 hover:text-foreground">
            blog
          </Link>{" "}
          is where it will appear.
        </p>
      ) : (
        <ul className="space-y-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostMeta post={post} showTags={false} />
              <Link href={`/blog/${post.slug}`} className="group">
                <h3 className="mt-1 text-lg font-medium text-foreground/90 group-hover:text-foreground transition-colors">
                  {post.title}
                </h3>
              </Link>
              <p className="mt-2 text-muted-foreground">{post.summary}</p>
            </li>
          ))}
        </ul>
      )}
      <Link
        href="/blog"
        className="inline-block mt-8 text-sm text-foreground/70 hover:text-foreground transition-colors"
      >
        Read all posts →
      </Link>
    </PageSection>
  );
};

export default RecentWriting;
