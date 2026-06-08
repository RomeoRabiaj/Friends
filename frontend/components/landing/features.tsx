"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  Users,
  Briefcase,
  ShoppingBag,
  Bot,
  BarChart3,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Professional Network",
    description:
      "Build meaningful professional relationships with smart connection recommendations powered by AI.",
    gradient: "from-brand-400 to-brand-600",
  },
  {
    icon: Briefcase,
    title: "Project Management",
    description:
      "Manage projects seamlessly with Kanban boards, timelines, and real-time team collaboration tools.",
    gradient: "from-accent to-emerald-500",
  },
  {
    icon: ShoppingBag,
    title: "Services Marketplace",
    description:
      "Discover and hire top talent, or offer your services. Secure payments and milestone tracking built in.",
    gradient: "from-violet-400 to-purple-600",
  },
  {
    icon: Bot,
    title: "AI Copilot",
    description:
      "Your intelligent assistant that matches talent to opportunities, generates content, and automates workflows.",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    icon: BarChart3,
    title: "CRM & Analytics",
    description:
      "Track leads, manage relationships, and gain actionable insights with powerful analytics dashboards.",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    icon: Shield,
    title: "Community Hub",
    description:
      "Create white-label communities with paid memberships, events, and collaborative workspaces.",
    gradient: "from-rose-400 to-pink-500",
  },
];

export function Features() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-50/30 to-white dark:from-surface-dark dark:via-brand-950/10 dark:to-surface-dark" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            Everything you need
          </p>
          <h2 className="mt-3 text-hero font-display font-bold tracking-tight text-foreground">
            One platform to run your
            <br />
            <span className="text-gradient-brand">entire business</span>
          </h2>
          <p className="mt-4 text-body-lg text-ink-secondary">
            No more juggling between LinkedIn, Upwork, and HubSpot. 
            Friends brings it all together in one AI-powered ecosystem.
          </p>
        </div>

        {/* Features grid — Bento style */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:shadow-md hover:border-border/80",
                index === 0 && "sm:col-span-2 lg:col-span-1",
                index === 2 && "lg:col-span-1"
              )}
            >
              {/* Hover gradient overlay */}
              <div
                className={cn(
                  "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-5",
                  "bg-gradient-to-br",
                  feature.gradient
                )}
              />

              {/* Icon */}
              <div
                className={cn(
                  "inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br shadow-sm",
                  feature.gradient
                )}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="mt-4 text-h3 font-display font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-body-sm text-ink-secondary">
                {feature.description}
              </p>

              {/* Learn more link */}
              <a
                href="#"
                className="link-animated mt-4 inline-flex items-center gap-1 text-sm font-medium"
              >
                Learn more
                <span className="transition-transform duration-150 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-20 grid gap-8 rounded-2xl border border-border bg-card/50 p-8 sm:grid-cols-3">
          {[
            { value: "99.9%", label: "Uptime SLA" },
            { value: "50K+", label: "Active Users" },
            { value: "150+", label: "Countries" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-display font-bold text-foreground">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-ink-tertiary">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}