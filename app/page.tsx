import Sidebar from "../components/Sidebar";
import HeroCard from "../components/HeroCard";
import CourseCard from "../components/CourseCard";
import RecentActivityCard from "../components/RecentActivityCard";
import StatsCard from "../components/StatsCard";
import CourseDistribution from "../components/CourseDistribution";
import ProgressChart from "../components/ProgressChart";
import MotionWrapper from "../components/MotionWrapper";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1117] flex">
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto">
        <section className="grid grid-cols-12 gap-6">

          <article className="col-span-12">
            <MotionWrapper>
              <HeroCard />
            </MotionWrapper>
          </article>

          <article className="col-span-12 md:col-span-3">
            <MotionWrapper>
              <CourseCard
                title="Web Development"
                progress={75}
              />
            </MotionWrapper>
          </article>

          <article className="col-span-12 md:col-span-3">
            <MotionWrapper>
              <CourseCard
                title="Data Structures"
                progress={60}
              />
            </MotionWrapper>
          </article>

          <article className="col-span-12 md:col-span-3">
            <MotionWrapper>
              <CourseCard
                title="Machine Learning"
                progress={40}
              />
            </MotionWrapper>
          </article>

          <article className="col-span-12 lg:col-span-9">
            <MotionWrapper>
              <RecentActivityCard />
            </MotionWrapper>
          </article>

          <article className="col-span-12 lg:col-span-3">
            <MotionWrapper>
              <StatsCard />
            </MotionWrapper>
          </article>

          <article className="col-span-12 md:col-span-3">
            <MotionWrapper>
              <CourseDistribution />
            </MotionWrapper>
          </article>

          <article className="col-span-12 lg:col-span-9">
            <MotionWrapper>
              <ProgressChart />
            </MotionWrapper>
          </article>

        </section>
               

        <footer className="text-center text-zinc-500 py-8">
          LearnX Student Dashboard • Built with Next.js & Tailwind CSS
        </footer>

      
      </main>
    </div>
  );
}