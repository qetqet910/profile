"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, Mail, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-black pt-16 pb-8 relative z-20">
      <div className="container px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight text-white">
              qetqet910
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed text-sm">
              Engineering with precision. <br/>
              Building digital experiences that matter.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
             <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors" asChild>
                <Link href="https://github.com/qetqet910" target="_blank" aria-label="Github">
                  <Github className="h-4 w-4" />
                </Link>
             </Button>
                          <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors" asChild>
                <Link href="https://www.linkedin.com/in/hyeonmin-kim-5386643a1" target="_blank" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </Link>
             </Button>
             <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors" asChild>
                <Link href="mailto:haemmin48@gmail.com" aria-label="Email">
                  <Mail className="h-4 w-4" />
                </Link>
             </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} qetqet910. All rights reserved.</p>
          <div className="flex gap-6">
             <p>Designed in Dark Mode</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
