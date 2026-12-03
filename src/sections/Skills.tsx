import React, { useState, useEffect } from 'react';
import {
  Code,
  Globe,
  Terminal,
  Database,
  Layers,
  Cpu,
  Workflow,
  Zap,
  ShieldCheck,
  PlayCircle,
  Pause,
  Play,
} from 'lucide-react';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { SkillsCanvas, type SkillCategory, type SkillTier } from '../components/ui/SkillsCanvas';

interface SkillItem {
  name: string;
  category: SkillCategory;
  label: SkillTier;
  summary: string;
  icon: React.ReactNode;
}

interface SkillsProps {
  hiringManagerMode?: boolean;
}

export const Skills: React.FC<SkillsProps> = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<string>('React');
  const [paused, setPaused] = useState<boolean>(false);

  const skills: SkillItem[] = [
    // Frontend
    { name: 'React', category: 'Frontend', label: 'Confident', summary: 'Component architecture, custom hooks, and state-driven UI systems.', icon: <Code className="w-4 h-4" /> },
    { name: 'Next.js', category: 'Frontend', label: 'Confident', summary: 'SSR, App Router, and performance-focused full-stack web apps.', icon: <Globe className="w-4 h-4" /> },
    { name: 'Tailwind CSS', category: 'Frontend', label: 'Confident', summary: 'Responsive design tokens, utility systems, and dark/light theming.', icon: <Globe className="w-4 h-4" /> },
    { name: 'Vite', category: 'Frontend', label: 'Confident', summary: 'Fast local HMR, code-splitting, and optimized production bundles.', icon: <Zap className="w-4 h-4" /> },
    { name: 'Framer Motion', category: 'Frontend', label: 'Intermediate', summary: 'Accessible scroll reveals, layout transitions, and spring physics.', icon: <PlayCircle className="w-4 h-4" /> },

    // Backend & DB
    { name: 'Node.js', category: 'Backend & DB', label: 'Intermediate', summary: 'REST APIs, async job pipelines, and server-side integrations.', icon: <Terminal className="w-4 h-4" /> },
    { name: 'Express', category: 'Backend & DB', label: 'Confident', summary: 'Middleware pipelines, request validation, and webhook handlers.', icon: <Terminal className="w-4 h-4" /> },
    { name: 'Supabase', category: 'Backend & DB', label: 'Confident', summary: 'PostgreSQL auth, row-level security, and real-time subscriptions.', icon: <Database className="w-4 h-4" /> },
    { name: 'PostgreSQL', category: 'Backend & DB', label: 'Intermediate', summary: 'Relational schema design, indexing, and transactional queries.', icon: <Layers className="w-4 h-4" /> },
    { name: 'Prisma ORM', category: 'Backend & DB', label: 'Intermediate', summary: 'Type-safe database clients, migrations, and relation modeling.', icon: <Workflow className="w-4 h-4" /> },
    { name: 'Redis', category: 'Backend & DB', label: 'Intermediate', summary: 'Low-latency caching, rate limiting, and ephemeral session state.', icon: <Layers className="w-4 h-4" /> },
    { name: 'Python', category: 'Backend & DB', label: 'Learning', summary: 'Computer vision prototyping and pose-estimation benchmarking.', icon: <Cpu className="w-4 h-4" /> },

    // DevOps & Tools
    { name: 'Vercel', category: 'DevOps & Tools', label: 'Confident', summary: 'Zero-config edge deployments, serverless functions, and previews.', icon: <Globe className="w-4 h-4" /> },
    { name: 'GitHub Actions', category: 'DevOps & Tools', label: 'Intermediate', summary: 'Automated type-checking, build verification, and CI workflows.', icon: <Workflow className="w-4 h-4" /> },
    { name: 'Razorpay', category: 'DevOps & Tools', label: 'Intermediate', summary: 'Secure checkout flows, signature verification, and order webhooks.', icon: <ShieldCheck className="w-4 h-4" /> },
    { name: 'Zod Validation', category: 'DevOps & Tools', label: 'Confident', summary: 'Strict runtime schema validation for forms and API payloads.', icon: <ShieldCheck className="w-4 h-4" /> },

    // Creative 3D
    { name: 'GSAP', category: 'Creative 3D', label: 'Intermediate', summary: 'Timeline choreography and scroll-pinned motion sequences.', icon: <PlayCircle className="w-4 h-4" /> },
    { name: 'Three.js / WebGL', category: 'Creative 3D', label: 'Learning', summary: 'Interactive 3D scenes, R3F configurators, and custom GLSL shaders.', icon: <Globe className="w-4 h-4" /> },
  ];

  const categories = [
    { label: 'All', value: 'All' },
    { label: 'Frontend', value: 'Frontend' },
    { label: 'Backend & database', value: 'Backend & DB' },
    { label: 'DevOps & tools', value: 'DevOps & Tools' },
    { label: '3D & creative', value: 'Creative 3D' },
  ];

  const filteredSkills = skills.filter((s) => {
    if (activeTab === 'All') return true;
    return s.category === activeTab;
  });

  // Keep selectedSkill synced when switching category tabs
  useEffect(() => {
    if (!filteredSkills.some((s) => s.name === selectedSkill) && filteredSkills.length > 0) {
      setSelectedSkill(filteredSkills[0].name);
    }
  }, [activeTab, filteredSkills, selectedSkill]);

  const activeSkillItem =
    skills.find((s) => s.name === selectedSkill) || filteredSkills[0] || skills[0];

  const handleSelectSkill = (name: string) => {
    setSelectedSkill(name);
    const matched = skills.find((s) => s.name === name);
    if (matched && activeTab !== 'All' && activeTab !== matched.category) {
      setActiveTab('All');
    }
  };

  return (
    <section
      id="skills"
      className="w-full min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-16 py-20 bg-slate-50 border-t border-slate-200/80 text-slate-900"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-start gap-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col items-start max-w-2xl text-left">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-wider mb-2">
              02 — Stack
            </span>
            <h2 className="font-space text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
              Skills and technical ecosystem
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
              Interactive 4-lane system architecture map across frontend, backend, infrastructure, and 3D engineering.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs & Animation Pause Toggle */}
        <ScrollReveal delay={0.05} className="w-full">
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white p-2 rounded-xl border border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveTab(cat.value)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === cat.value
                      ? 'bg-slate-900 text-white font-medium'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono text-xs transition-colors cursor-pointer shrink-0"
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
        </ScrollReveal>

        {/* 2D Canvas System Architecture Map */}
        <div className="w-full">
          <SkillsCanvas
            skills={skills.map(({ name, category, label }) => ({ name, category, label }))}
            activeCategory={activeTab}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
            paused={paused}
          />
        </div>

        {/* Selected Skill Inspector */}
        {activeSkillItem && (
          <div className="w-full bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                {activeSkillItem.icon}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-space font-semibold text-sm sm:text-base text-slate-900">
                    {activeSkillItem.name}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {activeSkillItem.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {activeSkillItem.summary}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center shrink-0 text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
              {activeSkillItem.label}
            </span>
          </div>
        )}

        {/* Screen-Reader & SSR Skill Index */}
        <ul className="sr-only" aria-label="Technical skills index">
          {filteredSkills.map((skill) => {
            const isSelected = selectedSkill === skill.name;
            return (
              <li key={skill.name}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectSkill(skill.name)}
                >
                  {skill.name} — {skill.label} ({skill.category})
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
