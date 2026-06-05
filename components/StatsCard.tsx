import {
  BookOpen,
  Clock,
  Flame,
  Trophy,
} from "lucide-react";

export default function StatsCard() {
  const stats = [
    {
      icon: BookOpen,
      value: "8",
      label: "Courses",
    },
    {
      icon: Clock,
      value: "92",
      label: "Hours",
    },
    {
      icon: Flame,
      value: "12",
      label: "Day Streak",
    },
    {
      icon: Trophy,
      value: "4",
      label: "Certificates",
    },
  ];

  return (
    <article className="bg-[#151515] border border-zinc-800 rounded-[28px] p-6 h-full">
      <h2 className="text-white text-3xl font-semibold mb-6">
        Statistics
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
                bg-[#1b1b1b]
                rounded-2xl
                p-4
                border
                border-zinc-800
              "
            >
              <Icon
                size={22}
                className="text-cyan-400 mb-3"
              />

              <h3 className="text-white text-2xl font-bold">
                {item.value}
              </h3>

              <p className="text-zinc-400 text-sm">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </article>
  );
}