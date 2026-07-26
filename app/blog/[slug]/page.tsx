import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { ArrowLeft, CalendarDays, FileText } from "lucide-react";
import { BLOG_POSTS, type BlogPost, type BlogBlock } from "@/data/blogData";

function renderBlock(block: BlogBlock) {
  if (block.type === "p") {
    return <p className="text-gray-700 leading-relaxed">{block.text}</p>;
  }
  if (block.type === "h3") {
    return <h3 id={block.id} className="font-semibold text-[#00263f] text-xl scroll-mt-28 pt-2">{block.text}</h3>;
  }
  if (block.type === "h4") {
    return <h4 className="font-semibold text-[#00263f] text-lg scroll-mt-28 pt-2">{block.text}</h4>;
  }
  if (block.type === "list") {
    return (
      <ul className="space-y-2 list-disc pl-5 text-gray-700">
        {block.items?.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    );
  }
  if (block.type === "table" && block.headers && block.rows) {
    return (
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">{block.headers.map((h, i) => <th key={i} className="text-left px-4 py-3 font-bold text-[#00263f] text-xs uppercase tracking-wider">{h}</th>)}</tr>
          </thead>
          <tbody>{block.rows.map((row, ri) => <tr key={ri} className="border-t border-gray-100">{row.map((cell, ci) => <td key={ci} className="px-4 py-3 text-gray-700">{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return null;
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Brisks Estimation`,
    description: post.excerpt,
    alternates: { canonical: `https://brisksestimation.com/blog/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-3xl font-bold text-[#00263f] mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you are looking for does not exist.</p>
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const toc = post.toc || [];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    image: post.image ? `https://brisksestimation.com${post.image}` : undefined,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Brisks Estimation" },
    publisher: { "@type": "Organization", name: "Brisks Estimation", logo: { "@type": "ImageObject", url: "https://brisksestimation.com/logo.png" } },
    description: post.excerpt,
  };

  return (
    <main>
      <Script id="article-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <article className="py-20 md:py-28 bg-white">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 items-start">
          <div>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-[#00263f] hover:text-orange-500 mb-8">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
            <header className="mb-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#00263f] mb-3">Blog</p>
              <h1 className="text-3xl md:text-4xl font-bold text-[#00263f] mb-4">{post.title}</h1>
              <div className="inline-flex items-center gap-2 text-sm text-gray-500">
                <CalendarDays className="h-4 w-4" /> {post.date}
              </div>
            </header>
            <div className="relative h-[300px] md:h-[400px] overflow-hidden rounded-2xl mb-10 shadow-xl border border-gray-100">
              {post.image ? (
                <Image src={post.image} alt={post.title} fill className="object-cover" priority />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#00263f] to-[#0b3c5d] flex items-center justify-center">
                  <FileText className="h-24 w-24 text-white/20" />
                </div>
              )}
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl p-7 md:p-10 space-y-8 shadow-sm">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-4 scroll-mt-28">
                  <h2 className="font-bold text-2xl text-[#00263f]">{section.title}</h2>
                  {section.blocks.map((block, i) => (
                    <div key={i}>{renderBlock(block)}</div>
                  ))}
                </section>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-24 space-y-6">
            {toc.length > 0 && (
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#00263f] mb-3">On this page</p>
                <nav className="space-y-2">
                  {toc.map((item) => (
                    <div key={item.id}>
                      <a href={`#${item.id}`} className="block text-xs text-gray-600 hover:text-[#00263f] transition-colors">{item.title}</a>
                      {item.children?.map((child) => (
                        <a key={child.id} href={`#${child.id}`} className="block pl-3 text-[11px] text-gray-400 hover:text-[#00263f] transition-colors mt-1">{child.title}</a>
                      ))}
                    </div>
                  ))}
                </nav>
              </div>
            )}
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
              <p className="text-xs font-bold text-[#00263f] uppercase tracking-wider mb-3">Need an Estimate?</p>
              <p className="text-sm text-gray-700 mb-4">Get a detailed, CSI-formatted cost estimate for your project.</p>
              <Link href="/pricing" className="block text-center bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors">Get a Free Quote</Link>
              <Link href="/services" className="block text-center mt-2 text-[#00263f] hover:text-orange-500 text-xs font-semibold underline underline-offset-2 transition-colors">View All Services</Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
