"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { challenges } from "@/data/challenges";

export function ChallengeGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isIframeLoading, setIsIframeLoading] = useState(true);

  // Reset loading state when slide changes
  useEffect(() => {
    setIsIframeLoading(true);
  }, [currentIndex]);

  const paginate = (newDirection: number) => {
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = challenges.length - 1;
      if (nextIndex >= challenges.length) nextIndex = 0;
      return nextIndex;
    });
  };

  const getIndex = (offset: number) => {
    let index = currentIndex + offset;
    if (index < 0) index = challenges.length + index;
    if (index >= challenges.length) index = index % challenges.length;
    return index;
  };

  // Visible indices: prev, current, next
  const visibleIndices = [-1, 0, 1];

  return (
    <div className="relative w-full h-[700px] flex flex-col items-center justify-center py-10 overflow-hidden">
      {/* Cards Container */}
      <div className="relative w-full max-w-[1600px] h-[500px] flex items-center justify-center perspective-1000">
        <AnimatePresence initial={false} mode="popLayout">
          {visibleIndices.map((offset) => {
            const index = getIndex(offset);
            const challenge = challenges[index];
            const isCenter = offset === 0;

            return (
              <motion.div
                key={`${index}-${offset}`} // Unique key for position
                initial={{
                    scale: 0.8,
                    x: offset * 800, // Increased spacing for wider cards
                    opacity: 0,
                    zIndex: 0,
                    rotateY: offset * 45
                }}
                animate={{
                    scale: isCenter ? 1 : 0.85,
                    x: offset * (isCenter ? 0 : 750), // Adjusted spacing
                    opacity: isCenter ? 1 : 0.4,
                    zIndex: isCenter ? 10 : 5,
                    rotateY: isCenter ? 0 : offset * 25,
                    filter: isCenter ? 'blur(0px)' : 'blur(2px)'
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    opacity: { duration: 0.4 }
                }}
                className={`absolute w-[90%] md:w-[80%] lg:w-[75%] h-full rounded-2xl bg-background border border-border shadow-2xl overflow-hidden ${isCenter ? 'cursor-default' : 'cursor-pointer'}`}
                onClick={() => {
                    if (!isCenter) paginate(offset);
                }}
              >
                {/* Content */}
                <div className="w-full h-full relative group bg-secondary/10">
                  {/* Load iframe ONLY for center card to optimize performance */}
                  {isCenter ? (
                    <>
                        {isIframeLoading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-secondary/5 backdrop-blur-sm z-20 transition-opacity duration-300">
                                <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-background/80 border border-white/10 shadow-lg backdrop-blur-md">
                                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                                    <span className="text-xs text-muted-foreground font-mono">Loading Preview...</span>
                                </div>
                            </div>
                        )}
                        <iframe
                          src={challenge.url}
                          title={challenge.title}
                          className={`w-full h-full border-0 transition-opacity duration-500 ${isIframeLoading ? 'opacity-0' : 'opacity-100'}`}
                          loading="lazy"
                          onLoad={() => setIsIframeLoading(false)}
                        />
                    </>
                  ) : (
                    /* Placeholder for side cards */
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-secondary/20 to-secondary/5 p-8 text-center select-none">
                        <h3 className="text-2xl font-bold text-muted-foreground mb-4">{challenge.title}</h3>
                        <p className="text-sm text-muted-foreground/50">Click to view</p>
                    </div>
                  )}

                  {/* Overlay for Center Card Info */}
                  {isCenter && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 pointer-events-none">
                        <div className="pointer-events-auto">
                            <h3 className="text-3xl font-bold text-white mb-2">{challenge.title}</h3>
                            <div className="flex items-center justify-between mt-4">
                                <span className="text-white/70 font-mono">
                                    #{index + 1} / {challenges.length}
                                </span>
                                <Button 
                                    size="sm" 
                                    variant="secondary" 
                                    asChild
                                    className="gap-2"
                                >
                                    <a href={challenge.url} target="_blank" rel="noopener noreferrer">
                                        Open Fullscreen <ExternalLink className="w-4 h-4" />
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-12 z-20">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full h-14 w-14 border-2"
          onClick={() => paginate(-1)}
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <div className="px-6 py-2 rounded-full bg-secondary/50 border border-white/10 font-mono text-sm">
            {currentIndex + 1} / {challenges.length}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full h-14 w-14 border-2"
          onClick={() => paginate(1)}
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}