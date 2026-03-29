import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GLASSMORPHIC DARK MODE TEMPLATE MODULE
 * 
 * Features:
 * - Framer Motion animations
 * - Backdrop blur glass effects
 * - Fully responsive hero & gallery
 * - Self-contained schema & data
 */

const GlassmorphicDarkModeComponent = ({ data }) => {
    if (!data) return null;
    const { profile, projects } = data;

    return (
        <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden relative">
            {/* Background Blobs */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px]" />
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 p-6">
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="max-w-6xl mx-auto bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl px-8 py-4 flex justify-between items-center shadow-2xl"
                >
                    <div className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                        {profile.name}
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
                        <a href="#work" className="hover:text-white transition-colors">Portfolio</a>
                        <a href="#about" className="hover:text-white transition-colors">About</a>
                    </div>
                </motion.div>
            </nav>

            <main className="relative z-10 max-w-6xl mx-auto px-6 pt-40 pb-20">
                {/* Hero Section */}
                <section className="mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase text-cyan-400 mb-8">
                            {profile.role}
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 tracking-tighter leading-none">
                            Building <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500">
                                Digital Worlds.
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-light mb-12">
                            {profile.bio}
                        </p>

                        {profile.avatar_url && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="w-24 h-24 rounded-3xl border-2 border-white/10 overflow-hidden shadow-2xl p-1 bg-white/5 backdrop-blur-sm"
                            >
                                <img src={profile.avatar_url} alt={profile.name} className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" />
                            </motion.div>
                        )}
                    </motion.div>
                </section>

                {/* Project Gallery */}
                <section id="work" className="space-y-12">
                    <div className="flex items-end justify-between mb-16">
                        <h2 className="text-3xl font-bold tracking-tight">Recent Experiments</h2>
                        <div className="h-px flex-1 bg-white/10 mx-8 mb-3" />
                        <span className="text-slate-500 font-mono text-sm">{projects.length} Entries</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <AnimatePresence>
                            {projects.map((project, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-4 h-full overflow-hidden hover:bg-white/10 transition-colors"
                                >
                                    <div className="aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 relative border border-white/5">
                                        {project.imageUrl ? (
                                            <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                                        ) : (
                                            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700 italic">No Preview Image</div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
                                    </div>

                                    <div className="px-6 pb-6">
                                        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
                                            {project.desc}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded-full text-slate-300">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </section>
            </main>

            <footer className="border-t border-white/5 py-32 px-6">
                <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse mb-8" />
                    <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">Ready to connect?</h2>
                    <p className="text-slate-500 mb-12">Designed by {profile.name} // Crafted with Glassmorphism</p>
                    <div className="flex gap-4">
                        <button className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform active:scale-95">Get in touch</button>
                        <button className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all">View source</button>
                    </div>
                </div>
            </footer>
        </div>
    );
};

/* THE FINAL MODULE OBJECT */
const GlassmorphicDarkModeModule = {
    id: "glassmorphic-dark-v1",

    metadata: {
        hasImages: true,
        isAnimated: true,
        aesthetic: "Modern Glassmorphism with deep space backgrounds, animated blobs, and smooth Framer Motion transitions."
    },

    demoData: {
        profile: {
            name: "ELARA VANCE",
            role: "Immersive Designer",
            bio: "Crafting digital experiences that live at the intersection of aesthetic beauty and functional perfection. Specializing in high-performance WebGL and React applications.",
            avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
        },
        projects: [
            {
                title: "NEBULAE",
                desc: "A generative art experiment using GLSL and Three.js to visualize cosmic radiation patterns in real-time.",
                tech: ["Three.js", "React", "GLSL"],
                imageUrl: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600"
            },
            {
                title: "KINETIC",
                desc: "A motion-centric e-commerce dashboard prototype focusing on micro-interactions and high-FPS transitions.",
                tech: ["Framer Motion", "Next.js", "Tailwind"],
                imageUrl: "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&q=80&w=600"
            }
        ]
    },

    formSchema: {
        type: "object",
        required: ["profile", "projects"],
        properties: {
            profile: {
                type: "object",
                required: ["name", "role", "bio"],
                properties: {
                    name: { type: "string", title: "Full Name" },
                    role: { type: "string", title: "Professional Role" },
                    bio: { type: "string", title: "Biography", minLength: 20 },
                    avatar_url: { type: "string", title: "Profile Image URL (Optional)", format: "uri" }
                }
            },
            projects: {
                type: "array",
                title: "Portfolio Projects",
                minItems: 1,
                items: {
                    type: "object",
                    required: ["title", "desc", "tech"],
                    properties: {
                        title: { type: "string", title: "Project Title" },
                        desc: { type: "string", title: "Description" },
                        tech: { type: "array", title: "Technologies", items: { type: "string" } },
                        imageUrl: { type: "string", title: "Preview Image URL", format: "uri" }
                    }
                }
            }
        }
    },

    component: GlassmorphicDarkModeComponent
};

export default GlassmorphicDarkModeModule;
