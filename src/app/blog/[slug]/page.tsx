import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Section } from "@/components/ui";
import { FinalCta } from "@/components/FinalCta";
import { getPost, getPosts } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function Page({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <Section narrow className="page-hero">
        <div className="stack">
          <p className="eyebrow">{post.category} · {post.readMinutes} min de leitura</p>
          <h1 className="h1">{post.title}</h1>
          <p className="lead muted">{post.excerpt}</p>
        </div>
      </Section>
      <Section narrow tone="sand">
        <article className="prose">
          {post.body.map((b, i) => (
            <div key={i}>
              {b.heading && <h2 className="h3">{b.heading}</h2>}
              <p className="body">{b.text}</p>
            </div>
          ))}
        </article>
        <div style={{ marginTop: 48 }}><Button variant="link" href="/blog">Voltar ao blog</Button></div>
      </Section>
      <FinalCta />
    </>
  );
}
