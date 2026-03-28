export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 sm:px-10 bg-white text-slate-900">
      <section className="mx-auto flex max-w-5xl flex-col gap-10">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 shadow-lg shadow-slate-200/40">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-500">Intern Landing Page</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Welcome, Interns!</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
            This page is your entry point to the team, guidance, and resources. Explore the goals, timeline, and what makes working here exciting.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-xl font-semibold">Team Lead</h2>
              <p className="mt-3 text-slate-600">ANUBHAW</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-xl font-semibold">Your Mission</h2>
              <p className="mt-3 text-slate-600">Learn quickly, contribute confidently, and collaborate with the team to ship meaningful features.</p>
            </div>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-3xl bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/20">
            <h3 className="text-xl font-semibold">What to Expect</h3>
            <p className="mt-4 text-slate-200 leading-7">
              Structured onboarding, regular check-ins, and a supportive environment designed to help you grow.
            </p>
          </article>

          <article className="rounded-3xl bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/20">
            <h3 className="text-xl font-semibold">Core Values</h3>
            <p className="mt-4 text-slate-200 leading-7">
              Collaboration. Learning. Ownership. Impact. These are the principles that guide every project.
            </p>
          </article>

          <article className="rounded-3xl bg-slate-900 p-8 text-white shadow-lg shadow-slate-900/20">
            <h3 className="text-xl font-semibold">Next Steps</h3>
            <p className="mt-4 text-slate-200 leading-7">
              Start with the onboarding checklist, connect with your mentor, and begin your first task.
            </p>
          </article>
        </section>
      </section>
    </main>
  );
}
