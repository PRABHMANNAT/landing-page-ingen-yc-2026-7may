"use client";

import FAQ from "../FAQ";
const FAQS = [
  {
    q: "What's included in the free Explorer plan?",
    a: "Explorer gives one teammate Aristotle role-brief drafts, 25 candidate searches per month, and one active role. It's everything you need to test proof-first hiring on a single position before inviting your team.",
  },
  {
    q: "How does seat-based billing work?",
    a: "Each seat covers one team member. Multiply the listed price by the number of seats. Sherlock Agents are separate add-ons.",
  },
  {
    q: "What's the difference between Aristotle and Sherlock?",
    a: "Aristotle drafts a role brief and searches for candidates. Sherlock checks work samples against their claims. Your team makes the hiring decision.",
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
  return <FAQ pricing items={FAQS.map(({ q, a }) => [q, a])} />;
}
