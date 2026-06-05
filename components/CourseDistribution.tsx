export default function CourseDistribution() {
  return (
    <article className="bg-[#151515] border border-zinc-800 rounded-[28px] p-6">
      <h2 className="text-white text-2xl font-semibold mb-6">
        Course Distribution
      </h2>

      <div className="flex justify-center">
        <div className="w-48 h-48 rounded-full border-[22px] border-cyan-400 relative">
          <div className="absolute inset-6 rounded-full bg-[#151515]" />
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
    <div className="text-center">
    <h3 className="text-white text-3xl font-bold">
      75%
    </h3>
    <p className="text-zinc-400 text-sm">
      Completed
    </p>
    </div>
    </div>
      <p>
        className="hover:scale-[1.02]
        transition-all
        duration-300"
      </p>
    </article>
  );
}