import { Metadata } from "next";
import { getProjectById } from "@/app/actions";
import { notFound, permanentRedirect } from "next/navigation";
import { Calendar, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const project = await getProjectById(id);

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    const shareImage = project.media.find((item) => item.type === "image");
    return {
        title: project.title,
        description: project.description.substring(0, 160),
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: {
            title: `${project.title} | OgeDecor`,
            description: project.description.substring(0, 160),
            url: `/projects/${project.slug}`,
            images: shareImage ? [{ url: shareImage.url, alt: shareImage.alt || project.title }] : [],
        },
    };
}

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProjectById(id);

    if (!project) {
        // Fallback for mock data or 404
        if (["1", "2", "3", "4"].includes(id)) {
            return (
                <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-6">
                    <h1 className="text-4xl font-serif text-gold mb-4">Sample Project</h1>
                    <p className="text-muted mb-8">This is a placeholder for a sample project. Add a real project via the admin dashboard to see the full details page.</p>
                    <Link href="/" className="text-gold flex items-center gap-2 hover:underline">
                        <ArrowLeft size={16} /> Back to Home
                    </Link>
                </div>
            );
        }
        return notFound();
    }
    if (id !== project.slug) permanentRedirect(`/projects/${project.slug}`);

    const { title, description, category, completionDate, media } = project;
    const mediaItems = Array.isArray(media) ? media : [];

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Project Hero */}
            <section className="relative h-[70vh] w-full overflow-hidden bg-obsidian text-white">
                <ProjectCover media={mediaItems[0]} />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-12 left-0 right-0">
                    <div className="container mx-auto px-6">
                        <Link href="/projects" className="inline-flex items-center gap-2 text-[#f4d28d] text-sm uppercase tracking-widest mb-8 hover:text-white transition-colors">
                            <ArrowLeft size={16} /> Portfolio
                        </Link>
                        <h1 className="text-5xl md:text-7xl font-serif mb-4">{title}</h1>
                        <div className="flex flex-wrap gap-6 text-sm uppercase tracking-widest text-white/60">
                            <span className="flex items-center gap-2">
                                <Tag size={16} className="text-[#f4d28d]" /> {category}
                            </span>
                            {completionDate && <span className="flex items-center gap-2">
                                <Calendar size={16} className="text-[#f4d28d]" /> {new Date(completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                            </span>}
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Info */}
            <section className="py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-4">
                            <h2 className="text-2xl font-serif text-gold mb-6">Brief</h2>
                            <div className="h-1 w-12 bg-gold mb-8" />
                        </div>
                        <div className="lg:col-span-8">
                            <p className="text-xl leading-relaxed text-muted whitespace-pre-wrap">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Media Gallery */}
            {mediaItems.length > 0 && <section className="pb-16 md:pb-24" aria-labelledby="project-gallery">
                <div className="container mx-auto px-6">
                    <h2 id="project-gallery" className="mb-6 font-serif text-3xl md:mb-8 md:text-4xl">Project gallery</h2>
                    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        {mediaItems.map((item, index) => (
                            <li key={item.url} className="aspect-[4/3] min-w-0 overflow-hidden rounded-sm bg-surface-muted">
                                {item.type === "video" ? (
                                    <video
                                        src={item.url}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        aria-label={`${title} video ${index + 1}`}
                                        className="size-full bg-obsidian object-contain"
                                    />
                                ) : (
                                    <a href={item.url} target="_blank" rel="noreferrer" className="block size-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold" aria-label={`Open ${title} photo ${index + 1} in a new tab`}>
                                        {/* Direct URLs can point to hosts outside Next's image allowlist. */}
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={item.url} alt={item.alt || `${title} photo ${index + 1}`} loading="lazy" decoding="async" className="size-full object-cover" />
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>}

            {/* Navigation */}
            <section className="py-24 border-t border-foreground/10">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-muted mb-8 uppercase tracking-widest text-xs">Interested in a similar project?</p>
                    <Link
                        href="/contact"
                        className="inline-block border border-gold text-gold px-12 py-4 font-bold tracking-widest uppercase hover:bg-gold hover:text-on-gold transition-all duration-300"
                    >
                        Book a Consultation
                    </Link>
                </div>
            </section>
        </div>
    );
}
