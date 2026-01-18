"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

const LiquidOrb = dynamic(
  () => import("@/features/home/liquid-orb"),
  { ssr: false }
);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden">
      {/* Background Interaction */}
      <LiquidOrb />

      <section className="container relative z-10 mx-auto px-6 pt-20">
        <motion.div 
          style={{ y, opacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex items-center gap-3">
             <span className="inline-block h-px w-10 bg-primary/60" />
             <span className="font-display text-sm font-medium uppercase tracking-widest text-primary">
                UX-Focused Frontend Developer
             </span>
          </div>

          <h1 className="font-display text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl mix-blend-overlay">
            Solving Problems<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                With Context.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-relaxed text-muted-foreground">
            화려한 겉모습보다 <strong>문제의 맥락(Context)</strong>을 먼저 봅니다.<br />
            과시적인 애니메이션을 지양하고, 사용자와 비즈니스에<br /> 
            실질적인 가치를 주는 <strong>이유 있는 인터랙션</strong>을 설계합니다.
          </p>
          
          <div className="mt-12 flex gap-4">
            <Button size="lg" className="rounded-full px-8" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth'})}>
                View Projects
            </Button>
            <Button size="lg" variant="ghost" className="rounded-full px-8" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}>
                Contact Me
            </Button>
          </div>
        </motion.div>
      </section>
      
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.div>
    </div>
  );
}
