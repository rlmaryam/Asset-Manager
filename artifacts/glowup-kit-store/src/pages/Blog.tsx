import React from 'react';
import { blogPosts } from '@/data/blogs';
import { Link } from 'wouter';

export default function Blog() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl font-serif font-bold">The Journal</h1>
        <p className="text-lg text-muted-foreground">
          Inspiration, routines, and honest advice for becoming your best self.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="group flex flex-col gap-4 rounded-2xl transition-all duration-300 hover:shadow-md bg-card border border-transparent hover:border-border overflow-hidden">
            <Link href={`#`} className="aspect-[4/3] overflow-hidden bg-muted cursor-pointer block">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.author}</span>
              </div>
              <h2 className="text-xl font-serif font-bold mb-3 group-hover:text-primary transition-colors cursor-pointer">
                {post.title}
              </h2>
              <p className="text-muted-foreground text-sm mb-6 flex-1">
                {post.excerpt}
              </p>
              <Link href={`#`} className="text-primary font-medium text-sm hover:underline underline-offset-4 inline-flex items-center w-fit">
                Read article &rarr;
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
