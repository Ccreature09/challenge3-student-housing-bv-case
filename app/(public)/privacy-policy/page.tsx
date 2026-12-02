import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information", title: "2. Information We Collect" },
  { id: "usage", title: "3. How We Use Your Information" },
  { id: "sharing", title: "4. Sharing of Information" },
  { id: "security", title: "5. Data Security" },
  { id: "retention", title: "6. Data Retention" },
  { id: "rights", title: "7. Your Privacy Rights" },
  { id: "cookies", title: "8. Cookies" },
  { id: "changes", title: "9. Changes to This Policy" },
  { id: "contact", title: "10. Contact Us" },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-5xl">

        {/* BACK LINK */}
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-950"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        {/* HEADER */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
            <ShieldCheck size={32} />
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
            Student Housing BV
          </p>

          <h1 className="text-4xl font-extrabold text-blue-950 md:text-5xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-500">
            Your privacy matters to us. This page explains what personal
            information may be collected when you use our platform and
            how that information is handled.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-8 md:grid-cols-[260px_1fr]">

          {/* TABLE OF CONTENTS */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:sticky md:top-8">
            <h2 className="mb-5 text-lg font-bold text-blue-950">
              On this page
            </h2>

            <nav className="space-y-3">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-sm text-slate-600 transition hover:text-blue-700"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* POLICY SECTIONS */}
          <div className="space-y-6">

            <section id="introduction" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                1. Introduction
              </h2>
              <p className="leading-7 text-slate-600">
                Student Housing BV provides a platform designed to support
                student housing management. This Privacy Policy explains
                how personal information may be collected, used and handled
                when you access or use our platform.
              </p>
            </section>

            <section id="information" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                2. Information We Collect
              </h2>
              <p className="mb-3 leading-7 text-slate-600">
                Depending on how you use the platform, the information
                collected may include:
              </p>
              <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Personal details, such as your name and email address.</li>
                <li>Account and login-related information.</li>
                <li>Housing-related requests and maintenance reports.</li>
                <li>Messages or complaints submitted through the platform.</li>
                <li>Technical information needed to operate the platform.</li>
              </ul>
            </section>

            <section id="usage" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                3. How We Use Your Information
              </h2>
              <p className="mb-3 leading-7 text-slate-600">
                Personal information may be used for purposes such as:
              </p>
              <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>Creating and managing user accounts.</li>
                <li>Providing access to platform features.</li>
                <li>Managing housing-related requests and reports.</li>
                <li>Communicating important updates to users.</li>
                <li>Maintaining and improving the platform.</li>
              </ul>
            </section>

            <section id="sharing" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                4. Sharing of Information
              </h2>
              <p className="leading-7 text-slate-600">
                Personal information should only be shared when necessary
                for legitimate platform operations, when authorised by the
                user, or when required by applicable law. The organisation
                operating the platform should identify any third-party
                services that may process user information.
              </p>
            </section>

            <section id="security" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                5. Data Security
              </h2>
              <p className="leading-7 text-slate-600">
                Protecting personal information is important. Appropriate
                technical and organisational measures should be used to
                protect information against unauthorised access, loss
                or misuse.
              </p>
            </section>

            <section id="retention" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                6. Data Retention
              </h2>
              <p className="leading-7 text-slate-600">
                Personal information should only be retained for as long
                as necessary for the purposes for which it was collected,
                or for as long as required by applicable legal obligations.
                The actual retention periods should be defined by the
                organisation operating the platform.
              </p>
            </section>

            <section id="rights" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                7. Your Privacy Rights
              </h2>
              <p className="mb-3 leading-7 text-slate-600">
                Depending on applicable data protection law, you may have
                rights concerning your personal information, including:
              </p>
              <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-600">
                <li>The right to access your personal information.</li>
                <li>The right to request corrections.</li>
                <li>The right to request deletion in certain circumstances.</li>
                <li>The right to object to certain processing.</li>
                <li>The right to request data portability where applicable.</li>
              </ul>
            </section>

            <section id="cookies" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                8. Cookies
              </h2>
              <p className="leading-7 text-slate-600">
                The platform may use cookies or similar technologies
                where necessary for functionality, security or other
                purposes. Any optional cookies and tracking technologies
                should be disclosed and handled according to applicable
                consent requirements.
              </p>
            </section>

            <section id="changes" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                9. Changes to This Policy
              </h2>
              <p className="leading-7 text-slate-600">
                This Privacy Policy may be updated when the platform
                or its data practices change. Users should be informed
                of important updates where appropriate.
              </p>
            </section>

            <section id="contact" className="scroll-mt-8 rounded-2xl bg-white p-7 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-blue-950">
                10. Contact Us
              </h2>
              <p className="leading-7 text-slate-600">
                If you have questions about this Privacy Policy or how
                personal information is handled, please contact us
                through our Contact page.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex rounded-full bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Contact Us
              </Link>
            </section>

          </div>
        </div>

        {/* FOOTER NOTE */}
        <p className="mt-10 text-center text-sm text-slate-400">
          Student Housing BV — Privacy Policy
        </p>

      </div>
    </main>
  );
}