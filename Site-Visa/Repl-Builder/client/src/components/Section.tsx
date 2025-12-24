import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  background?: "white" | "gray" | "blue";
}

export function Section({ id, className, children, background = "white" }: SectionProps) {
  const bgStyles = {
    white: "bg-background",
    gray: "bg-secondary/30 border-y border-border/50",
    blue: "bg-primary text-primary-foreground",
  };

  return (
    <section id={id} className={cn("py-16 md:py-24 overflow-hidden relative", bgStyles[background], className)}>
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
