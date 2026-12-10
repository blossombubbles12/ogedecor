"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/app/actions";
import { useEffect, useState } from "react";

export default function FeaturedProjects() {
    const [projects, setProjects] = useState<any[]>([]);

    useEffect(() => {
        async function fetchProjects() {
            const data = await getProjects();
            setProjects(data);
        }
        fetchProjects();
    }, []);

    // Fallback to mock data if no projects exist yet
    const displayProjects = projects.length > 0 ? projects.slice(0, 4) : [
        {
            id: "1",
            title: "The Neo-Lagos Penthouse",
            category: "Residential",
            media: [{ url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop", type: "image" }],
        },
        {
            id: "2",
            title: "Vibranium Lounge",
            category: "Commercial",
            media: [{ url: "https://images.unsplash.com/photo-1552353617-3bfd679b3bdd?q=80&w=1200&auto=format&fit=crop", type: "image" }],
        },
        {
            id: "3",
            title: "Serengeti Villa",
            category: "Residential",
            media: [{ url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop", type: "image" }],
        },
        {
            id: "4",
            title: "Onyx Office Complex",
            category: "Commercial",
            media: [{ url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop", type: "image" }],
        },
    ];

    return (
        <section id="projects" className="py-16 sm:py-24 bg-strip-pattern">
            <div className="container mx-auto px-3 sm:px-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 sm:mb-16">
                    <div>
                        <h3 className="text-gold tracking-[0.2em] text-xs sm:text-sm uppercase mb-2 sm:mb-4">Selected Works</h3>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-foreground">Our Portfolio</h2>
                    </div>
                    <Link href="/projects" className="group flex items-center gap-2 text-muted hover:text-gold transition-colors mt-4 md:mt-0 text-xs sm:text-sm uppercase tracking-wider font-medium">
                        <span>View All Projects</span>
                        <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
                    {displayProjects.map((project: any, index: number) => {
                        const firstMedia = Array.isArray(project.media) ? project.media[0] : project.media;
                        const imageUrl = typeof firstMedia === 'string' ? firstMedia : firstMedia?.url;
                        const size = index === 0 || index === 3 ? "col-span-2 md:col-span-2" : "col-span-1";

                        return (
                            <Link href={`/projects/${project.id}`} key={project.id} className={size}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    viewport={{ once: true }}
                                    className="group relative h-[200px] sm:h-[320px] md:h-[400px] overflow-hidden bg-neutral-900 cursor-pointer rounded-lg sm:rounded-xl"
                                >
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${imageUrl})` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-colors duration-300" />

                                    <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-6 md:p-8">
                                        <p className="text-[#f4d28d] text-[9px] sm:text-xs uppercase tracking-wider sm:tracking-widest mb-1 sm:mb-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                                            {project.category}
                                        </p>
                                        <h3 className="text-sm sm:text-xl md:text-2xl font-serif text-white line-clamp-1">{project.title}</h3>
                                    </div>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
