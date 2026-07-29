"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right";
}

export function Sheet({ isOpen, onClose, children, side = "right" }: SheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: side === "right" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "right" ? "100%" : "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-0 z-50 h-full w-[300px] bg-cream shadow-2xl",
              side === "right" ? "right-0" : "left-0"
            )}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-charcoal hover:bg-stone transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="p-8 pt-16">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
