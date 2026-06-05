import { Home, BookOpen, BarChart3, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-[#151515] border-r border-zinc-800 p-6 flex flex-col">
      <h1 className="text-3xl font-bold text-white mb-12">
        LearnX
      </h1>

      <nav>
        <ul className="space-y-4">
          <li className="flex items-center gap-3 bg-zinc-800 text-white p-4 rounded-xl">
            <Home size={20} />
            Dashboard
          </li>

          <li className="flex items-center gap-3 text-zinc-400 p-4">
            <BookOpen size={20} />
            Courses
          </li>

          <li className="flex items-center gap-3 text-zinc-400 p-4">
            <BarChart3 size={20} />
            Analytics
          </li>

          <li className="flex items-center gap-3 text-zinc-400 p-4">
            <Settings size={20} />
            Settings
          </li>
        </ul>
      </nav>
      <p>
        className="hover:scale-[1.02]
        transition-all
        duration-300"
      </p>

    </aside>
    
  );
}