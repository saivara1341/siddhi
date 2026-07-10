import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const SERVICES = [
    {
        title: "Artificial Intelligence",
        desc: "Deep learning models and intelligent systems that adapt and evolve to solve complex problems.",
        color: "bg-blue-900"
    },
    {
        title: "Generative AI",
        desc: "Creating new content, designs, and solutions with cutting-edge generative models.",
        color: "bg-purple-900"
    },
    {
        title: "Agentic AI",
        desc: "Autonomous AI agents that reason, plan, and execute complex multi-step workflows.",
        color: "bg-emerald-900"
    },
    {
        title: "Intelligent Automation",
        desc: "End-to-end automation that transforms operations with precision and reliability.",
        color: "bg-orange-900"
    },
];

export function ServicesSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section
            id="services"
            ref={containerRef}
            className="py-24 md:py-32 relative border-t border-border/30 bg-background"
        >
            <div className="max-w-5xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl md:text-6xl font-black mb-16 tracking-tight leading-[1.1] text-foreground text-center"
                >
                    Our Expertise
                </motion.h2>

                <div className="flex flex-col gap-8">
                    {SERVICES.map((s, i) => {
                        const targetScale = 1 - (SERVICES.length - i) * 0.05;
                        const opacity = useTransform(scrollYProgress, [i / SERVICES.length, (i + 1) / SERVICES.length], [0.5, 1]);
                        const scale = useTransform(scrollYProgress, [i / SERVICES.length, (i + 1) / SERVICES.length], [0.8, 1]);

                        return (
                            <motion.div
                                key={s.title}
                                style={{
                                    top: `${i * 100}px`,
                                    position: "sticky",
                                    scale: scale,
                                    opacity: opacity,
                                }}
                                className={`rounded-3xl p-10 sm:p-12 text-white shadow-2xl ${s.color}`}
                            >
                                <h3 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight">
                                    {s.title}
                                </h3>
                                <p className="text-lg sm:text-xl leading-relaxed text-white/80 max-w-2xl">
                                    {s.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
