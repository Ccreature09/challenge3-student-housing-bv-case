import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Users,
  ClipboardList,
  Wrench,
  HeartHandshake,
  Target,
} from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-blue-100">

      {/* HERO SECTION */}
      <section className="bg-blue-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">

          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-300">
            About Student Housing BV
          </p>

          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Making student living
            <br />
            easier and better.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">
            We aim to make student housing management simpler by bringing
            essential housing information, communication and everyday
            services together in one convenient platform.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-blue-950 transition hover:bg-blue-100"
          >
            Get in touch
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>


      {/* WHO WE ARE */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
              Who We Are
            </p>

            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              A simpler approach to student housing.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Student Housing BV is a student housing management platform
              designed to make everyday accommodation matters easier to
              organise and manage.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Living in student accommodation involves more than simply
              having a place to stay. Students may need to report maintenance
              issues, communicate concerns and stay informed about their
              living environment.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our goal is to bring these everyday housing activities together
              in one accessible place, creating a more organised experience
              for both students and housing administrators.
            </p>
          </div>

          <div className="rounded-3xl bg-blue-50 p-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-900 text-white">
              <Building2 size={40} />
            </div>

            <h3 className="mt-7 text-center text-2xl font-bold text-blue-950">
              Student Housing BV
            </h3>

            <p className="mt-4 text-center leading-7 text-slate-600">
              Bringing students, housing information and everyday
              accommodation management closer together.
            </p>

          </div>

        </div>
      </section>


      {/* OUR MISSION */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
            <Target size={30} />
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
            Our Mission
          </p>

          <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
            Making housing management less complicated.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            Our mission is to create a more convenient and organised
            student housing experience. By bringing important information
            and housing-related activities together, we aim to make
            communication and everyday management easier.
          </p>

        </div>
      </section>


      {/* WHAT WE OFFER */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
              Our Platform
            </p>

            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              What can you do with our platform?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">
              A central place for managing important student housing
              activities and information.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {/* FEATURE 1 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                <Building2 size={28} />
              </div>

              <h3 className="text-lg font-bold text-blue-950">
                Housing Information
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Access relevant information about student accommodation
                and housing arrangements.
              </p>

            </div>

            {/* FEATURE 2 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                <Wrench size={28} />
              </div>

              <h3 className="text-lg font-bold text-blue-950">
                Maintenance Requests
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Report maintenance problems and keep housing-related
                issues organised.
              </p>

            </div>

            {/* FEATURE 3 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                <ClipboardList size={28} />
              </div>

              <h3 className="text-lg font-bold text-blue-950">
                Complaints & Requests
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Submit housing-related concerns and keep track of
                important requests.
              </p>

            </div>

            {/* FEATURE 4 */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                <Users size={28} />
              </div>

              <h3 className="text-lg font-bold text-blue-950">
                User Management
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Provide students and administrators with access to
                relevant platform information and tools.
              </p>

            </div>

          </div>
        </div>
      </section>


      {/* OUR VALUES */}
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
              What Matters To Us
            </p>

            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              The values behind our platform
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <Users className="mx-auto text-blue-800" size={35} />

              <h3 className="mt-5 text-xl font-bold text-blue-950">
                Student First
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Understanding student needs and making housing-related
                tasks easier to navigate.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <HeartHandshake className="mx-auto text-blue-800" size={35} />

              <h3 className="mt-5 text-xl font-bold text-blue-950">
                Support & Communication
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Encouraging clear communication and a more organised
                approach to housing concerns.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <Target className="mx-auto text-blue-800" size={35} />

              <h3 className="mt-5 text-xl font-bold text-blue-950">
                Simplicity
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Bringing useful information and everyday housing
                activities together in one place.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* CALL TO ACTION */}
      <section className="bg-blue-950 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Have questions or need assistance?
          </h2>

          <p className="mt-5 leading-7 text-blue-100">
            We'd love to hear from you. Visit our contact page
            and get in touch with our team.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-bold text-blue-950 transition hover:bg-blue-100"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}