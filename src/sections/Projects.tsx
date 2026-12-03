import { ArrowLeft, ArrowRight, ExternalLink, Github, Pause, Play, Search, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { Magnetic } from '../components/ui/Magnetic';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { ProjectsCanvas } from '../components/ui/ProjectsCanvas';

interface Project {
  name: string;
  category: 'Full-Stack' | 'Frontend' | 'Creative & 3D' | 'AI & Mobile';
  status: 'LIVE' | 'COMING SOON';
  desc: string;
  image?: string;
  tech: string[];
  liveLink?: string;
  gitLink?: string;
}

interface ProjectsProps {
  hiringManagerMode?: boolean;
}

export const Projects: React.FC<ProjectsProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  const projects: Project[] = [
    {
      name: 'Eva Bloom',
      category: 'Full-Stack',
      status: 'LIVE',
      desc: "Jewelry e-commerce store with product galleries, dynamic cart, secure Razorpay checkout, and real-time inventory management.",
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJqSrkr-blVDlX-HqAMtgVWLBL_yE--HjGpwbLYv6e0b58ziTzsUEeO9T4iKqnLasMR-ECqRhV6Lx0UJ_uoLT91MSU0lGZGNYRSS7JPXPOy5lZjtcg4nAU_JThBCHXjCNeXC6nJqHvgRpzopKgDI0cRFohcnwUU71SMmOk2x8j5WrAirP5djf3ARtOmsw38pmDQSZWvQbRQqmZesJqoSGyIt6mZIUBWTNjIULtYqu8eGL3IuV5kn1f7oGMDsd6jRAngLDOQos6QOE',
      tech: ['React', 'Node.js', 'Supabase', 'Prisma', 'Razorpay', 'Resend', 'Redis'],
      liveLink: import.meta.env.VITE_LIVE_LINK_EVA_BLOOM || 'https://evabloom.in',
      gitLink: import.meta.env.VITE_GITHUB_REPO_EVA_BLOOM || 'https://github.com/manthanut27/eva-bloom',
    },
    {
      name: 'BMW M4 GT3',
      category: 'Creative & 3D',
      status: 'LIVE',
      desc: 'Interactive 3D motorsport showcase with 360-degree rotation, paint customizer, and performance specs visualization using WebGL and R3F.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRtINeOCqG1mM8fr76lQr2CjlqlFZNlgd6LpvVspmJRDpL8s2qCs132OdeZbjN1C1Om-VyUZNZ_7BKL8AR71FbfpNNkDF0WqgM7PZ_qxFjGSwCv73QvcMloRcfIB9H9n-GZf2N-r7WSGa-RPycEYMU4O4f0Td-xZjXxyo7Ho8PPr4oRxWY95LN0_Ep1NJd1cWvaQ8pAqR2RlLz61XKZOmHUsLJhjsKBGQ-fG1f5Miv6_HV920SF72i6LpFzlAAyNYpJwHmqwLRgjU',
      tech: ['Next.js', 'R3F', 'GSAP', 'Framer', 'Tailwind'],
      liveLink: import.meta.env.VITE_LIVE_LINK_BMW || 'https://bmw-m4.manthanut.site',
      gitLink: import.meta.env.VITE_GITHUB_REPO_BMW || 'https://github.com/manthanut27/bmw-m4-showcase',
    },
    {
      name: 'Quiz Application',
      category: 'Frontend',
      status: 'LIVE',
      desc: 'Interactive quiz application covering HTML, CSS, and modern JavaScript with persistent score storage and animated transitions.',
      image: '/quiz-image.png',
      tech: ['React', 'GSAP', 'Tailwind CSS'],
      liveLink: import.meta.env.VITE_LIVE_LINK_QUIZ || 'https://quiz.manthanut.site',
      gitLink: import.meta.env.VITE_GITHUB_REPO_QUIZ || 'https://github.com/manthanut27/quiz',
    },
    {
      name: 'React Animations',
      category: 'Creative & 3D',
      status: 'LIVE',
      desc: 'WebGL and scroll animation showcase featuring split-column curtain reveals, clip-path transitions, and a scroll-pinned circular carousel.',
      image: '/react-animation.png',
      tech: ['React', 'Three.js', 'R3F', 'GSAP', 'Lenis', 'GLSL'],
      liveLink: import.meta.env.VITE_LIVE_LINK_REACT_ANIMATIONS || 'https://react-animation-xi.vercel.app',
      gitLink: import.meta.env.VITE_GITHUB_REPO_REACT_ANIMATIONS || 'https://github.com/manthanut27/react-animation',
    },
    {
      name: 'FitMirror',
      category: 'AI & Mobile',
      status: 'COMING SOON',
      desc: 'Mobile fitness tracking application with real-time pose estimation for form feedback and workout repetition counting.',
      tech: ['TensorFlow.js', 'React Native', 'Expo', 'Python'],
    },
  ];

  const categories = [
    { label: 'All', value: 'All' },
    { label: 'Full-stack', value: 'Full-Stack' },
    { label: 'Frontend', value: 'Frontend' },
    { label: 'Creative & 3D', value: 'Creative & 3D' },
    { label: 'AI & mobile', value: 'AI & Mobile' },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategory === 'All' || p.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));

    return matchesCategory && matchesQuery;
  });

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory, searchQuery]);

  const safeIndex =
    filteredProjects.length > 0 ? Math.min(activeIndex, filteredProjects.length - 1) : 0;
  const activeProject = filteredProjects[safeIndex];

  const stepProject = (delta: number) => {
    if (filteredProjects.length <= 1) return;
    setActiveIndex((prev) => (prev + delta + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <section
      id="projects"
      className="w-full min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-16 py-20 bg-slate-50 text-slate-900 border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6">
        {/* Section Header & Circular Controls */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-left">
            <div className="flex flex-col items-start max-w-xl">
              <span className="font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">
                03 — Work
              </span>
              <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
                Selected projects and case studies
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                Production architectures, interactive WebGL applications, and developer tools.
              </p>
            </div>

            {filteredProjects.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-600 tabular-nums px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  disabled={filteredProjects.length <= 1}
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-slate-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all"
                  aria-label="Previous project"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  disabled={filteredProjects.length <= 1}
                  className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-slate-100 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-all"
                  aria-label="Next project"
                >
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-pressed={paused}
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-mono text-xs transition-colors cursor-pointer"
                >
                  {paused ? (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Filter & Search Bar */}
        <ScrollReveal delay={0.05}>
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2 rounded-xl border border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors shrink-0 cursor-pointer ${
                    selectedCategory === cat.value
                      ? 'bg-slate-900 text-white font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <input
                id="project-search"
                name="projectSearch"
                type="text"
                aria-label="Search projects"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-7 py-2 sm:py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-body text-base sm:text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-slate-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Circular Floating Paper Canvas + Active Project Spotlight */}
        {filteredProjects.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description={`No projects found matching "${searchQuery}" in ${selectedCategory}.`}
            actionLabel="Reset search"
            onAction={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          />
        ) : (
          <div className="flex flex-col gap-5 w-full">
            <ProjectsCanvas
              projects={filteredProjects.map(({ name, category, status, image }) => ({
                name,
                category,
                status,
                image,
              }))}
              activeIndex={safeIndex}
              onSelectIndex={setActiveIndex}
              paused={paused}
            />

            {activeProject && (
              <SpotlightCard className="w-full p-5 sm:p-6 border-slate-200 text-left">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex-1 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {activeProject.category}
                      </span>
                      <span
                        className={`text-[11px] font-mono font-medium px-2 py-0.5 rounded inline-flex items-center gap-1.5 ${
                          activeProject.status === 'LIVE'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-800 text-slate-200'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span>{activeProject.status === 'LIVE' ? 'Live' : 'In development'}</span>
                      </span>
                    </div>

                    <h3 className="font-space font-semibold text-xl sm:text-2xl text-slate-900">
                      {activeProject.name}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
                      {activeProject.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-slate-100 text-slate-700 font-mono text-[11px] px-2.5 py-0.5 rounded border border-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 lg:w-52">
                    {activeProject.status === 'LIVE' ? (
                      <>
                        <Magnetic strength={0.15} className="w-full">
                          <a
                            href={activeProject.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white text-center py-2.5 px-4 rounded-lg font-mono text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live demo</span>
                          </a>
                        </Magnetic>
                        <Magnetic strength={0.15} className="w-full">
                          <a
                            href={activeProject.gitLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-center py-2.5 px-4 rounded-lg font-mono text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        </Magnetic>
                      </>
                    ) : (
                      <div className="w-full py-2.5 px-3 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[11px] flex items-center justify-center gap-1.5 text-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>In development · Pose detection benchmarking</span>
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Screen-Reader & SSR Projects Directory */}
            <ul className="sr-only" aria-label="Projects directory">
              {filteredProjects.map((project, idx) => (
                <li key={project.name}>
                  <button type="button" onClick={() => setActiveIndex(idx)}>
                    {project.name} ({project.category}) — {project.desc}
                  </button>
                  {project.liveLink && <a href={project.liveLink}>{project.name} Live demo</a>}
                  {project.gitLink && <a href={project.gitLink}>{project.name} GitHub</a>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
