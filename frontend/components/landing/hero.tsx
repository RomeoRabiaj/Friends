"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-white to-white dark:from-brand-950/20 dark:via-surface-dark dark:to-surface-dark" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Decorative blobs */}
      <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-brand-300/20 blur-[100px] dark:bg-brand-500/10" />
      <div className="absolute bottom-40 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center pt-16 sm:pt-24 lg:pt-32 text-center">
          {/* Badge */}
          <div className="animate-fade-in-up">
            <Badge variant="default" className="mb-6 px-4 py-1.5 text-sm gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Powered Business OS</span>
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up max-w-4xl text-display-lg font-display font-bold tracking-tight text-foreground [animation-delay:100ms]">
            The unified{" "}
            <span className="text-gradient-brand">Operating System</span>
            <br />
            for Business &amp; Community
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up mt-6 max-w-2xl text-body-lg text-ink-secondary [animation-delay:200ms]">
            Friends integrates professional networking, project management, and a services marketplace 
            into one seamless platform. Powered by AI to connect talent with the right opportunities.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up mt-10 flex flex-col sm:flex-row items-center gap-4 [animation-delay:300ms]">
            <Button size="xl" className="gap-2 text-base">
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="xl" className="text-base">
              Watch demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="animate-fade-in-up mt-12 flex flex-col items-center gap-4 [animation-delay:400ms]">
            <p className="text-xs font-medium uppercase tracking-widest text-ink-tertiary">
              Trusted by innovators
            </p>
            <div className="flex items-center gap-8 opacity-50">
              {["Linear", "Stripe", "Vercel", "Figma", "Notion"].map((name) => (
                <span
                  key={name}
                  className="text-lg font-display font-bold tracking-tight text-ink-secondary"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Hero preview card */}
          <div className="animate-fade-in-up mt-16 w-full max-w-5xl rounded-2xl border border-border bg-card shadow-xl shadow-brand-500/5 dark:shadow-dark-xl [animation-delay:500ms]">
            <div className="flex items-center gap-2 border-b border-border px-6 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-error/80" />
                <div className="h-3 w-3 rounded-full bg-warning/80" />
                <div className="h-3 w-3 rounded-full bg-success/80" />
              </div>
              <span className="ml-3 text-xs font-medium text-ink-tertiary">
                friends.so / dashboard
              </span>
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Active Network", value: "12.4K", accent: "brand" },
                  { label: "Projects Live", value: "847", accent: "accent" },
                  { label: "Revenue GMV", value: "$2.1M", accent: "brand" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-secondary/50 p-4 text-center"
                  >
                    <div className={`text-2xl font-display font-bold ${stat.accent === 'brand' ? 'text-brand-500' : 'text-emerald-500'}`}>
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-ink-tertiary">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}