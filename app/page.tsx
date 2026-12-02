import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  House,
  Users,
  Headphones,
  Heart,
  LayoutDashboard,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-100 text-slate-900">

      {/* NAVIGATION BAR */}
      <header className="border-b border-slate-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-900 text-white">
              <Image src="/images/sidelogo.png" alt="Student Housing BV Logo" width={40} height={40} />
            </div>

            <div>
              <h1 className="text-xl font-bold leading-tight text-blue-950">
                Student
                <br />
                Housing BV
              </h1>
            </div>
          </Link>

          {/* NAVIGATION LINKS */}
          <div className="hidden items-center gap-9 font-semibold md:flex">
            
            <Link href="/about" className="transition hover:text-blue-700">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-blue-700">
              Contact
            </Link>

            <Link
              href="/login"
              className="rounded-xl bg-blue-900 px-7 py-3 text-white transition hover:bg-blue-800"
            >
              Log in
            </Link>
          </div>

          {/* MOBILE LOGIN */}
          <Link
            href="/login"
            className="rounded-lg bg-blue-900 px-5 py-2 text-sm text-white md:hidden"
          >
            Log in
          </Link>

        </nav>
      </header>


      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

        {/* LEFT SIDE */}
        <div>

          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-blue-700">
            Welcome to Student Housing BV
          </p>

          <h2 className="max-w-xl text-5xl font-extrabold leading-tight tracking-tight text-blue-950 md:text-6xl">
            Find your place.
            <br />
            Start your journey.
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            A student-focused platform designed to help you feel at home
            while making your next step simple and welcoming.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl bg-blue-900 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-1 hover:bg-blue-800"
            >
              Get started
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/about"
              className="rounded-xl border-2 border-blue-900 px-7 py-4 font-semibold text-blue-900 transition hover:bg-blue-50"
            >
              Learn more
            </Link>

          </div>

          {/* SMALL TRUST MESSAGE */}
          <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 size={18} className="text-green-600" />
            <span>Making student housing simpler</span>
          </div>

        </div>


        {/* RIGHT SIDE - HERO ILLUSTRATION */}
        <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-blue-50 p-8">

          {/* DECORATIVE CIRCLES */}
          <div className="absolute right-8 top-8 h-40 w-40 rounded-full bg-blue-100" />
          <div className="absolute bottom-8 left-8 h-32 w-32 rounded-full bg-indigo-100" />

          {/* ILLUSTRATION */}
          <div className="relative z-10 flex w-full max-w-md flex-col items-center">

            <div className="mb-[-25px] z-20 flex h-24 w-24 items-center justify-center rounded-full bg-blue-900 text-white shadow-xl">
              <GraduationCap size={60} strokeWidth={1.5} />
            </div>

            <div className="flex h-64 w-full items-end justify-center rounded-3xl border-4 border-white bg-blue-200 shadow-xl">

              <div className="relative flex h-48 w-64 items-center justify-center rounded-t-2xl bg-blue-900">

                <div className="absolute bottom-0 flex h-28 w-20 items-start justify-center rounded-t-xl bg-white pt-3">
                  <div className="h-4 w-4 rounded-full bg-blue-100" />
                </div>

                <House
                  size={75}
                  className="absolute top-5 text-white opacity-20"
                />

              </div>

            </div>

            <div className="mt-5 rounded-xl bg-white px-8 py-3 text-center font-semibold text-blue-950 shadow-md">
              A welcoming student community
            </div>

          </div>

        </div>

      </section>


     {/* WHY CHOOSE US SECTION */}
<section className="bg-slate-50 px-6 py-16">
  <div className="mx-auto max-w-7xl">

    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
        Student Housing BV
      </p>

      <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
        Why choose Student Housing BV?
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-slate-500">
        Everything you need to manage your student housing experience,
        brought together in one convenient place.
      </p>
    </div>

    {/* BENEFIT CARDS */}
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {/* CARD 1 */}
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
          <Users size={30} />
        </div>

        <span className="text-sm font-bold text-blue-700">01</span>

        <h3 className="mt-3 text-xl font-bold text-blue-950">
          Student-focused
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          A platform designed around student needs, making everyday
          housing matters easier to manage.
        </p>
      </div>

      {/* CARD 2 */}
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
          <LayoutDashboard size={30} />
        </div>

        <span className="text-sm font-bold text-blue-700">02</span>

        <h3 className="mt-3 text-xl font-bold text-blue-950">
          All-in-one platform
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Keep important housing information, requests and updates
          together in one accessible place.
        </p>
      </div>

      {/* CARD 3 */}
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
          <Headphones size={30} />
        </div>

        <span className="text-sm font-bold text-blue-700">03</span>

        <h3 className="mt-3 text-xl font-bold text-blue-950">
          Convenient support
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Make it easier to communicate housing concerns and keep
          track of important requests.
        </p>
      </div>

      {/* CARD 4 */}
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
          <Heart size={30} />
        </div>

        <span className="text-sm font-bold text-blue-700">04</span>

        <h3 className="mt-3 text-xl font-bold text-blue-950">
          A welcoming start
        </h3>

        <p className="mt-3 leading-7 text-slate-500">
          Helping students feel more comfortable, informed and
          supported throughout their housing experience.
        </p>
      </div>

    </div>
  </div>
</section>

      {/* FOOTER */}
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

    </main>
  );
}