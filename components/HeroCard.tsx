export default function HeroCard() {
  return (
    <article
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-zinc-800
        bg-[#151515]
        p-10
        shadow-2xl
      "
    >
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Decorative Icon */}
      <div className="absolute top-8 right-10 text-7xl opacity-20">
        🎓
      </div>

      {/* Content */}
      <div className="relative z-10">
        <p className="text-cyan-400 font-medium tracking-widest uppercase mb-3">
          Student Dashboard
        </p>

        <h1 className="text-white text-4xl md:text-6xl font-bold">
          Welcome Back, Harshita 👋
        </h1>

        <p className="mt-5 text-zinc-400 text-lg max-w-2xl">
          Track your learning progress, manage assignments, and
          stay consistent with your academic goals.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <div className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-5 py-3 text-cyan-300">
            🔥 12 Day Streak
          </div>

          <div className="rounded-full bg-white/5 border border-zinc-700 px-5 py-3 text-zinc-300">
            📚 3 Active Courses
          </div>

          <div className="rounded-full bg-white/5 border border-zinc-700 px-5 py-3 text-zinc-300">
            🎯 85% Completion
          </div>
        </div>
      </div>
    </article>
  );
}