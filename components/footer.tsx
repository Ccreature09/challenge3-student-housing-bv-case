import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

        <Link href="/" className="font-bold text-blue-950">
          STUDENT HOUSING BV
        </Link>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
          <Link href="/about" className="hover:text-blue-900">
            About us
          </Link>

          <Link href="/contact" className="hover:text-blue-900">
            Contact
          </Link>

          <Link href="/faq" className="hover:text-blue-900">
            FAQ
          </Link>

          <Link href="/privacy-policy" className="hover:text-blue-900">
            Privacy policy
          </Link>
        </div>

        <p className="text-sm text-slate-400">
          © 2026 Student Housing BV
        </p>

      </div>
    </footer>
  );
}