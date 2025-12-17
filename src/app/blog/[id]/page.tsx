import { posts } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function BlogDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const decodedTitle = decodeURIComponent(id);
    const post = posts.find((p) => p.title === decodedTitle);

    if (!post) {
        return (
            <div className="min-h-screen bg-brand-dark flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-white">Post Not Found</h1>
                    <Link href="/" className="text-brand-primary hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <main className="bg-brand-dark min-h-screen pb-24">
            {/* Hero Section */}
            <div className="relative h-[60vh] w-full">
                <div className="absolute inset-0">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="relative z-10 h-full max-w-4xl mx-auto px-6 flex flex-col justify-center">
                    <Link href="/#blog" className="inline-flex items-center text-white/60 hover:text-white transition-colors mb-8 w-fit gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Articles
                    </Link>
                    <div className="space-y-4">
                        <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-sm font-medium border border-brand-primary/20 w-fit">
                            {post.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-4 text-white/60">
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <article className="max-w-3xl mx-auto px-6 -mt-20 relative z-20">
                <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
                    <div
                        className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-p:text-white/80 prose-a:text-brand-primary prose-strong:text-white"
                        dangerouslySetInnerHTML={{ __html: post.content || '' }}
                    />

                    <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
                        <Link href="/" className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 transition-all">
                            More Articles
                        </Link>
                        {/* Placeholder for sharing or other actions */}
                    </div>
                </div>
            </article>
        </main>
    );
}
