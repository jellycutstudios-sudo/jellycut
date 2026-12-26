import { motion } from 'framer-motion';
import { Calendar, Clock, Globe, ArrowRight } from 'lucide-react';
import { posts } from '../data/posts';

const ease = [0.16, 1, 0.3, 1];

export default function Blog({ setRoute }) {
  return (
    <section className="relative min-h-screen bg-paper text-ink pt-28 md:pt-36 pb-20 md:pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Blog Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
            Insights &amp; Strategy
          </span>
          <h1 id="blog-title" className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ink leading-[1.05] font-normal tracking-tight">
            Journal.
          </h1>
          <p className="mt-5 text-muted text-base md:text-lg font-normal leading-relaxed max-w-2xl font-sans">
            Notes on AI video ads, brand identity, fast websites, and how we build for startups across India, the GCC, and beyond.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => {
            return (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease }}
                className="group flex flex-col bg-white border border-line rounded-2xl overflow-hidden hover:shadow-lg hover:border-jelly-mid/50 transition-all duration-300 relative"
              >
                {/* Image Section */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/5 border-b border-line/45">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" 
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors" />
                  
                  {/* Region Pill */}
                  <div className="absolute top-4 left-4 bg-ink/90 text-white border border-white/10 px-2.5 py-1 rounded-full text-[9px] font-semibold uppercase tracking-wider font-mono backdrop-blur-sm flex items-center gap-1">
                    <Globe className="w-3 h-3 text-jelly" />
                    <span>{post.region}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    {/* Meta Row */}
                    <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-wider text-muted font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-xl text-ink font-normal leading-snug group-hover:text-jelly-deep transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Summary */}
                    <p className="text-muted text-xs font-light leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>

                  {/* Read More button */}
                  <button
                    id={`read-post-${post.slug}`}
                    onClick={() => setRoute(`/blog/${post.slug}`)}
                    className="w-full bg-cream hover:bg-jelly/20 hover:text-ink text-jelly-deep font-semibold py-3 rounded-2xl text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-line/55 group-hover:border-jelly/20"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
