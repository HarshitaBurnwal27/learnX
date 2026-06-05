import { BookOpen } from "lucide-react";

interface CourseCardProps {
  title: string;
  progress: number;
}

export default function CourseCard({
  title,
  progress,
}: CourseCardProps) {
  return (
    <article
      className="
        bg-[#151515]
        border border-zinc-800
        rounded-[28px]
        p-6
        hover:scale-[1.02]
        transition-all
        duration-300
      "
    >
      <BookOpen
        size={28}
        className="text-cyan-400 mb-5"
      />

      <h3 className="text-white text-3xl font-semibold mb-6">
        {title}
      </h3>

      <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex justify-between mt-4">
        <span className="text-zinc-400">
          Progress
        </span>

        <span className="text-cyan-400 font-medium">
          {progress}%
        </span>
      </div>
    </article>
  );
}