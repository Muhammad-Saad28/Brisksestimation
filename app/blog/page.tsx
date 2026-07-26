import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText, CheckCircle2, Zap, LayoutGrid } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Construction Estimating Blog | Tips & Guides",
  description:
    "Expert guides on construction estimating, cost takeoffs, and bidding strategies. Learn how to estimate electrical, plumbing, drywall, masonry, and more.",
  alternates: { canonical: "https://brisksestimation.com/blog" },
  openGraph: { title: "Construction Estimating Blog | Brisks Estimation", description: "Expert guides and tips for construction estimating." },
};

export default function BlogPage() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" /> Resources & Insights
            </span>
            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
              Construction Estimating <span className="text-orange-500">Blog</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">Expert advice, industry trends, and in-depth guides to help you master construction cost estimation and win more bids.</p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/20 backdrop-blur-md">
          <div className="mx-auto max-w-[1200px] px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-white/70 uppercase tracking-wider">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-400" /> Expert Insights</span>
              <span className="hidden md:block w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2"><Zap className="h-4 w-4 text-orange-400" /> Updated Bi-Weekly</span>
              <span className="hidden md:block w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2"><LayoutGrid className="h-4 w-4 text-blue-400" /> All Trades Covered</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <article key={post.slug} className="bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col hover:shadow-lg hover:border-gray-200 transition-all duration-300">
                <div className="relative h-56 overflow-hidden bg-gray-100 group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10" />
                  {post.image ? (
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00263f] to-[#0b3c5d] flex items-center justify-center">
                      <FileText className="h-16 w-16 text-white/30" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/90 backdrop-blur-sm text-[#00263f] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{post.date}</span>
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-[#00263f] uppercase tracking-wider">
                    <FileText className="h-4 w-4" /> {post.source}
                  </div>
                  <h2 className="font-bold text-[#00263f] text-xl leading-snug mb-3 line-clamp-3">{post.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#00263f] hover:text-orange-500 transition-colors">
                    Read Full Article <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
