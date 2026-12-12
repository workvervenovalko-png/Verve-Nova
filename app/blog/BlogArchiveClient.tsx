"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Search, BookOpen } from "lucide-react";

interface BlogArchiveClientProps {
  initialBlogs: any[];
}

export function BlogArchiveClient({ initialBlogs }: BlogArchiveClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Software Engineering",
    "Cloud & DevOps",
    "Mobile Applications",
    "Enterprise Systems",
    "AI & Automation",
    "Cybersecurity & VAPT",
    "CX & Tech Support",
  ];

  const filteredBlogs = initialBlogs.filter((blog) => {
    const matchesSearch =
      blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.tags?.some((t: string) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-[1392px] mx-auto">
      {/* Header & Search Filter */}
      <div className="mb-14">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0070F3] text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] mb-7">
          NEWSROOM &amp; ENGINEERING INSIGHTS
        </span>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-normal text-[#0A0A0C] leading-[0.96] tracking-[-0.04em] max-w-5xl mb-7">
          Engineering{" "}
          <span className="inline-flex items-center justify-center px-6 sm:px-8 py-1 rounded-full bg-[#7C3AED] text-white font-medium align-middle">
            insights
          </span>{" "}
          &amp; tech essays.
        </h1>

        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-9 max-w-2xl">
          Technical case studies, cloud architectures, FinOps playbooks, and
          system design notes written by engineers at Verve Nova Technologies.
        </p>

        {/* Pill Search Bar */}
        <div className="relative max-w-xl mb-6">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search articles by title, keywords, or tech stack..."
            className="w-full h-13 rounded-full border border-black/[0.1] bg-white pl-12 pr-6 text-sm text-[#0A0A0C] placeholder:text-zinc-400 focus:outline-none focus:border-[#0070F3] shadow-xs transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0A0A0C] text-white shadow-xs"
                  : "bg-white text-zinc-700 border border-black/[0.08] hover:border-black/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-[32px] border border-black/[0.08] p-8 max-w-xl mx-auto">
          <BookOpen className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
          <h3 className="font-display text-lg font-medium text-[#0A0A0C] mb-1">
            No matching articles found
          </h3>
          <p className="text-xs text-zinc-500">
            Try adjusting your search query or switching categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBlogs.map((post) => {
            const thumb = post.coverImage || post.thumbnailUrl;
            return (
              <article
                key={post._id || post.slug}
                className="group rounded-[28px] overflow-hidden bg-white border border-black/[0.08] hover:border-[#0070F3]/40 hover:shadow-[0_24px_60px_-20px_rgba(10,10,12,0.14)] transition-all duration-300 flex flex-col"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-col h-full"
                >
                  {thumb && (
                    <div className="aspect-[16/9] bg-zinc-900 overflow-hidden">
                      <img
                        src={thumb}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-7 flex-grow flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0070F3] bg-[#0070F3]/10 px-3 py-1 rounded-full">
                        {post.category || "Engineering"}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
                        <Calendar className="w-3 h-3 text-[#0070F3]" />
                        <span>
                          {new Date(post.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>

                    <h2 className="font-display text-xl font-medium text-[#0A0A0C] mb-3 group-hover:text-[#0070F3] transition-colors tracking-tight leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-sm text-zinc-600 line-clamp-3 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                        {post.tags.slice(0, 3).map((tag: string, i: number) => (
                          <span
                            key={i}
                            className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 border border-zinc-300 px-2.5 py-0.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between text-xs font-medium text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors">
                      <span>Read article</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
