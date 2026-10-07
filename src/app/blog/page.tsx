import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import { getPosts } from "@/lib/data";

export const metadata: Metadata = { title: "Blog", description: "Olhares sobre inclusão e autonomia." };

export default async function Page() {
  const posts = await getPosts();
  return (
    <>
      <Section className="page-hero">
        <SectionHeading as="h1" eyebrow="Blog" title="Olhares sobre inclusão e autonomia" />
      </Section>
      <Section tone="sand">
        <div className="post-grid">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="post-card">
              <span className="eyebrow">{p.category} · {p.readMinutes} min</span>
              <h2 className="h4">{p.title}</h2>
              <p className="small muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
