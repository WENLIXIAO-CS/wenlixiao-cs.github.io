import ProfileCard from "./components/ProfileCard";
import ProjectCard from "./components/ProjectCard";
import Timeline from "./components/Timeline";
import NewsCard from "./components/NewsCard";
import DesktopNav from "./components/DesktopNav";
import MobileLayout from "./components/MobileLayout";
import ScrollReveal from "./components/ScrollReveal";
import { projects } from "./data/projects";
import { experiences, educations, services } from "./data/background";
import { newsItems } from "./data/news";
import { getStars } from "../lib/media";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Mobile: full-screen app with bottom tabs */}
      <div className="md:hidden">
        <MobileLayout />
      </div>

      {/* Desktop: scrolling layout with glassmorphism */}
      <div className="hidden md:block min-h-screen bg-[#f4f1ea] dark:bg-[#16130e] relative overflow-hidden">
        {/* Subtle warm paper wash */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#e9e2d4]/40 dark:bg-[#241d12]/30 rounded-full blur-[160px]" />
        </div>

        {/* Navigation */}
        <DesktopNav />

        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6 relative z-10">
          <div className="max-w-[1200px] mx-auto">
            <ProfileCard />
          </div>
        </section>

        {/* News Section */}
        <section id="news" className="py-16 px-6 relative z-10">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-12 text-[#1a2332] dark:text-white/90">News</h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="bg-[#fbf9f4]/80 dark:bg-white/[0.04] backdrop-blur-md rounded-3xl border border-white/60 dark:border-white/[0.06] shadow-[0_8px_40px_rgba(70,55,40,0.08)] dark:shadow-[0_8px_40px_rgba(0,0,0,0.2)] p-8">
                <NewsCard items={newsItems} />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Projects Section */}
        <section id="research" className="py-16 px-6 relative z-10">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-12 text-[#1a2332] dark:text-white/90">Research Projects</h2>
            </ScrollReveal>
            <div className="space-y-12">
              {projects.map((project, i) => (
                <ScrollReveal key={project.id} delay={i < 3 ? i * 80 : 0}>
                  <ProjectCard
                    title={project.title}
                    image={project.image}
                    imageType={project.imageType}
                    videoFit={project.videoFit}
                    points={project.points}
                    arxiv={project.arxiv}
                    website={project.website}
                    video={project.video}
                    code={project.code}
                    twitter={project.twitter}
                    pdf={project.pdf}
                    media={project.media}
                    authors={project.authors}
                    role={project.role}
                    stars={getStars(project.code)}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Background Section */}
        <section id="background" className="py-16 px-6 relative z-10">
          <div className="max-w-[1200px] mx-auto">
            <ScrollReveal>
              <h2 className="text-2xl font-bold mb-10 text-[#1a2332] dark:text-white/90">Background</h2>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Timeline
                experiences={experiences}
                educations={educations}
                services={services}
              />
            </ScrollReveal>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 relative z-10 border-t border-white/20 dark:border-white/[0.04]">
          <div className="max-w-[1200px] mx-auto text-center text-[#8b95a5] dark:text-white/30">
            &copy; {year} Wenli Xiao. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}
