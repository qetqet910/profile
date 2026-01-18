"use client";

import { ContactForm } from "@/components/contact-form";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Ready to <span className="text-primary">Coffeechat?</span>
          </h2>
          <p className="text-md text-muted-foreground max-w-2xl mx-auto">
            저와 대화를 해보고 싶은 마음이 있으신가요?<br className="hidden md:block"/>
            언제든지 편하게 연락주세요. 배우는 자세로 임하겠습니다.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-secondary/5 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm"
            >
                <ContactForm />
                
                <div className="mt-8 pt-8 border-t border-white/5 text-center">
                    <p className="text-sm text-muted-foreground mb-4">Or send me an email directly</p>
                    <a 
                        href="mailto:haemmin48@gmail.com" 
                        className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors font-medium"
                    >
                        <Mail className="w-4 h-4" />
                        haemmin48@gmail.com
                    </a>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
