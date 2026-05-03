import { ExternalLink, ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Autonomous AI Agents",
    description: "Custom AI agent ecosystems designed to automate complex workflows and decision-making processes for businesses.",
    tags: ["LangChain", "OpenAI", "Next.js"],
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: 2,
    title: "Automated Outreach System",
    description: "High-conversion outreach automation combining CRM integration and hyper-personalized AI messaging.",
    tags: ["Make.com", "Python", "Automation"],
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: 3,
    title: "High-End Web Development",
    description: "Immersive, high-performance web experiences and vibe coding interfaces built using cutting-edge frameworks and aesthetic design principles.",
    tags: ["React", "Framer Motion", "Tailwind"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    id: 4,
    title: "Commerce Intelligence Dashboard",
    description: "Real-time business analytics dashboard bridging raw sales data with actionable insights for e-commerce clients.",
    tags: ["TypeScript", "Data Viz", "Business Logic"],
    color: "from-indigo-500/20 to-pink-500/20",
  },
];

export default function Projects() {
  return (
    <section className="relative z-10 w-full min-h-screen bg-[#0a0a0a] py-32 px-8 md:px-24 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Real-Time Client Projects
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-light">
            A showcase of my recent work over the past year, blending AI capabilities, automation efficiency, and business understanding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-white/10"
            >
              {/* Subtle hover glow */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${project.color} blur-3xl -z-10`}
              />
              
              <div className="p-8 md:p-12 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <ExternalLink className="w-5 h-5 text-white/70" />
                    </div>
                    <div className="flex gap-2 flex-wrap justify-end max-w-[60%]">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full border border-white/20 bg-white/5 text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-semibold mb-4 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center text-sm font-medium text-white/80 group-hover:text-white transition-colors cursor-pointer">
                  View Case Study
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
