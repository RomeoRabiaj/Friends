"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CtaSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900" />
      
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Decorative blobs */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-white/10 blur-[80px]" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-brand-300/20 blur-[80px]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>AI-Powered. Community-Driven.</span>
        </div>

        <h2 className="mt-8 text-hero font-display font-bold tracking-tight text-white">
          Ready to transform how you
          <br />
          work and connect?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-body-lg text-brand-100/80">
          Join thousands of professionals and businesses already using Friends 
          to network, manage projects, and grow their revenue.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="xl"
            className="gap-2 bg-white text-brand-700 shadow-lg hover:bg-brand-50 hover:shadow-xl active:scale-[0.97] text-base"
          >
            Start free trial
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="xl"
            className="border-white/20 bg-white/5 text-white shadow-sm backdrop-blur-sm hover:bg-white/10 hover:text-white text-base"
          >
            Talk to sales
          </Button>
        </div>

        <p className="mt-6 text-sm text-brand-100/60">
          Free 14-day trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}