"use client";

import { Questions } from "../FAQ";
const FAQS = [
  {
    q: "What's included in the free Explorer plan?",
    a: "Explorer gives one teammate Aristotle role-brief drafts, 25 candidate searches per month, and one active role. It's everything you need to test proof-first hiring on a single position before inviting your team.",
  },
  {
    q: "How does seat-based billing work?",
    a: "Each seat is a person on your team who can run Aristotle searches and review Sherlock proofs. You can add or remove seats at any time — we prorate to the day. Sherlock Agents are billed separately as add-ons and shared across your workspace.",
  },
  {
    q: "What's the difference between Aristotle and Sherlock?",
    a: "Aristotle is the workflow agent — it drafts the role brief, runs the search, and ranks candidates. Sherlock is the proof agent — it triangulates GitHub depth, work history, university affiliations, and club leadership to verify what candidates claim.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Joining early access creates no subscription. Review the billing agreement and refund policy before purchasing.",
  },
  {
    q: "Can we discuss our security requirements?",
    a: "Talk to us about security reviews and SSO before choosing a Business plan.",
  },
  {
    q: "Do students get free access?",
    a: "Contact us about FORGE early access. These plans apply to recruiters only.",
  },
];

export default function PricingFAQ() {
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto max-w-[1320px] px-6 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <span className="label-mono text-brand-purple">[06] FAQ</span>
          <h2 className="mt-3 font-display text-[40px] md:text-[52px] tracking-tight leading-[1.05] text-brand-ink">
            Your questions, answered.
          </h2>
          <p className="mt-5 text-[16px] text-brand-muted max-w-md">
            Still curious? Book a demo with our team — we&rsquo;ll walk
            Aristotle and Sherlock through one of your live roles.
          </p>
          <a href="/book-demo" className="mt-7 inline-flex btn-dark">
            Book a demo
          </a>
        </div>

        <div className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
          <Questions items={FAQS.map(({ q, a }) => [q, a])} />
        </div>
      </div>
    </section>
  );
}
