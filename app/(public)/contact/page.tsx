import Link from "next/link";
import {
  Mail,
  MessageCircle,
  Wrench,
  HelpCircle,
  ArrowRight,
  Send,
  Clock,
} from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-blue-100">

      {/* HERO SECTION */}
      <section className="bg-blue-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-300">
            Contact Student Housing BV
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            We're here to help.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            Have a question, need assistance or want to share a concern?
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5">

          {/* LEFT SIDE */}
          <div className="lg:col-span-2">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
              Get in Touch
            </p>

            <h2 className="text-3xl font-extrabold text-blue-950">
              How can we help you?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you're a student looking for assistance or have
              a general question about our platform, we're here to help
              make things easier.
            </p>

            {/* CONTACT OPTIONS */}
            <div className="mt-10 space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <MessageCircle size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">
                    General Enquiries
                  </h3>
                  <p className="mt-1 leading-6 text-slate-500">
                    Questions about Student Housing BV or the platform.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Wrench size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">
                    Maintenance & Housing
                  </h3>
                  <p className="mt-1 leading-6 text-slate-500">
                    Questions or concerns about housing and maintenance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <HelpCircle size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">
                    Technical Support
                  </h3>
                  <p className="mt-1 leading-6 text-slate-500">
                    Experiencing difficulties using the platform?
                    Let us know.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">
                    Response Times
                  </h3>
                  <p className="mt-1 leading-6 text-slate-500">
                    Our team aims to respond to enquiries as soon as possible.
                  </p>
                </div>
              </div>

            </div>

            {/* FAQ LINK */}
            <div className="mt-12 rounded-2xl bg-blue-50 p-6">
              <h3 className="font-bold text-blue-950">
                Looking for a quick answer?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                You might find what you're looking for in our
                Frequently Asked Questions.
              </p>

              <Link
                href="/faq"
                className="mt-4 inline-flex items-center gap-2 font-bold text-blue-800 transition hover:text-blue-950"
              >
                Visit FAQ
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg lg:col-span-3 md:p-10">

            <h2 className="text-2xl font-extrabold text-blue-950">
              Send us a message
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Fill in the form below and tell us how we can assist you.
            </p>

            <form className="mt-8 space-y-6">

              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-blue-950"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-blue-950"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-blue-950"
                >
                  Subject
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="" disabled>
                    Select a subject
                  </option>
                  <option value="general">General Enquiry</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="complaint">Complaint</option>
                  <option value="technical">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-blue-950"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-4 font-bold text-white transition hover:bg-blue-800"
              >
                Send Message
                <Send size={18} />
              </button>

              <p className="text-center text-xs text-slate-400">
                Please avoid including sensitive personal information in your message.
              </p>

            </form>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-slate-50 px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <Mail className="mx-auto mb-5 text-blue-800" size={35} />

          <h2 className="text-3xl font-extrabold text-blue-950">
            We're always happy to hear from you.
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Find out more about who we are and what we're working towards.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-900 px-7 py-3 font-bold text-white transition hover:bg-blue-800"
          >
            About Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </main>
  );
}