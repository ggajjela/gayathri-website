"use client";

import { useState, type FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import Link from "next/link";
import { socialLinks } from "@/data/social";

const iconMap: Record<string, React.ElementType> = {
  Github,
  Linkedin,
  Mail,
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    }).then((res) => {
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      }
    });
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading
        title="Get in Touch"
        subtitle="I'm always open to new opportunities, collaborations, and conversations"
      />

      <div className="grid gap-12 md:grid-cols-2">
        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect with me</h3>
          <div className="space-y-4">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <Link
                  key={link.platform}
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  {Icon && <Icon size={20} />}
                  <span>{link.platform}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-8 rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">
              Open to internship and research opportunities. Currently based at{" "}
              <span className="font-medium text-foreground">
                Your University
              </span>
              .
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          {submitted ? (
            <div className="rounded-xl border border-primary/50 bg-primary/5 p-8 text-center">
              <p className="text-lg font-semibold text-primary">
                Thanks for reaching out!
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                I&apos;ll get back to you as soon as possible.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-1"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
