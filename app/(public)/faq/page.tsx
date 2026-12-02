"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowLeft, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "What is Student Housing BV?",
    answer:
      "Student Housing BV is a platform designed to make student housing management easier by bringing important housing information and services together in one place.",
  },
  {
    question: "Who can use the platform?",
    answer:
      "The platform is intended for students living in accommodation managed through Student Housing BV, as well as administrators responsible for managing housing matters.",
  },
  {
    question: "How do I access my account?",
    answer:
      "You can access your account through the Log in page. Use the account credentials provided to you to sign in.",
  },
  {
    question: "How can I report a maintenance problem?",
    answer:
      "If you experience a maintenance issue, you can use the maintenance request functionality on the platform to report the problem so it can be reviewed.",
  },
  {
    question: "Can I submit a complaint?",
    answer:
      "The platform provides a way to communicate housing-related concerns. You can use the available complaint functionality to submit an issue for review.",
  },
  {
    question: "What should I do if I have trouble logging in?",
    answer:
      "First, check that you are using the correct login credentials. If the problem continues, contact the support team for assistance.",
  },
  {
    question: "How is my personal information handled?",
    answer:
      "Personal information should be handled responsibly and only for purposes related to the platform. You can read more on our Privacy Policy page.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-4xl">

        {/* BACK LINK */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-950"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        {/* PAGE HEADER */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
            Help Centre
          </p>

          <h1 className="text-4xl font-extrabold text-blue-950 md:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-500">
            Have questions about Student Housing BV? Find answers to some
            of the most common questions below.
          </p>
        </div>

        {/* FAQ ACCORDION */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-bold text-blue-950">
                  {faq.question}
                </span>

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-blue-700 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-slate-100 px-6 pb-6 pt-4 leading-7 text-slate-500">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CONTACT SUPPORT */}
        <div className="mt-14 rounded-2xl bg-blue-950 p-8 text-center md:p-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white">
            <MessageCircle size={26} />
          </div>

          <h2 className="text-2xl font-bold text-white">
            Still have questions?
          </h2>

          <p className="mx-auto mt-3 max-w-lg leading-7 text-blue-100">
            Can't find the answer you're looking for? Get in touch with
            our team and we'll be happy to help.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-full bg-white px-7 py-3 font-bold text-blue-950 transition hover:bg-blue-100"
          >
            Contact Us
          </Link>
        </div>

      </div>
    </main>
  );
}