export default function RecentActivityCard() {
  const activities = [
    "Completed React Hooks",
    "Passed TypeScript Quiz",
    "Started Next.js Module",
    "Submitted DBMS Assignment",
  ];

  return (
    <article className="bg-[#151515] border border-zinc-800 rounded-[28px] p-6">
      <h2 className="text-white text-2xl font-semibold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-4">
        {activities.map((item) => (
          <div
            key={item}
            className="bg-zinc-800 rounded-xl p-4 text-zinc-300"
          >
            ✓ {item}
          </div>
        ))}
      </div>
      <p>
        className="hover:scale-[1.02]
        transition-all
        duration-300"
      </p>
    </article>
  );
}