import ThemeToggle from "./theme-toggle";

const stats = [
  ["Lightweight", "Fast by default"],
  ["Accessible", "Built for everyone"],
  ["Flexible", "Adapts to your style"],
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-5 py-6 text-[var(--foreground)] transition-colors duration-200 sm:px-10 sm:py-8">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between" aria-label="Main navigation">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--accent)] text-lg text-[var(--accent-foreground)] shadow-lg shadow-[color-mix(in_srgb,var(--accent)_25%,transparent)]" aria-hidden="true">
            ◒
          </span>
          <span>Calm space</span>
        </a>
        <ThemeToggle />
      </nav>

      <section id="top" className="mx-auto grid w-full max-w-6xl gap-10 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">A considered interface</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-7xl">
            Your space,<br />your <span className="text-[var(--accent)]">light.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-8 text-[var(--foreground-muted)]">
            A gentle workspace that puts comfort first. Switch between light and dark whenever the moment calls for it.
          </p>
          <a href="#details" className="mt-9 inline-flex min-h-12 items-center rounded-full bg-[var(--accent)] px-6 font-semibold text-[var(--accent-foreground)] shadow-lg shadow-[color-mix(in_srgb,var(--accent)_25%,transparent)] transition duration-200 hover:-translate-y-1 hover:bg-[var(--accent-strong)]">
            Explore the details <span className="ml-3" aria-hidden="true">→</span>
          </a>
        </div>

        <aside className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-xl shadow-[color-mix(in_srgb,var(--foreground)_8%,transparent)] sm:p-10" aria-label="Theme preview">
          <div className="absolute -right-20 -top-20 size-56 rounded-full bg-[var(--accent)] opacity-15 blur-3xl" aria-hidden="true" />
          <p className="relative text-sm font-semibold text-[var(--foreground-muted)]">Current atmosphere</p>
          <div className="relative mt-12 flex items-end justify-between">
            <div>
              <p className="text-4xl font-semibold tracking-tight">Balanced</p>
              <p className="mt-2 text-[var(--foreground-muted)]">Made to feel easy.</p>
            </div>
            <span className="grid size-16 place-items-center rounded-2xl bg-[var(--surface-muted)] text-3xl" aria-hidden="true">✦</span>
          </div>
          <div className="relative mt-10 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"><div className="h-full w-3/4 rounded-full bg-[var(--accent)]" /></div>
        </aside>
      </section>

      <section id="details" className="mx-auto grid w-full max-w-6xl gap-4 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
        {stats.map(([title, description]) => (
          <article key={title} className="rounded-2xl p-4 transition-colors hover:bg-[var(--surface-muted)]">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-[var(--foreground-muted)]">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
