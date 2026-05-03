import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import { Mail, Phone } from "lucide-react";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Home() {
  return (
    <main className="bg-[#121212]">
      {/* Cinematic Scrollytelling Section */}
      <ScrollyCanvas />

      {/* Work Grid Section */}
      <Projects />

      {/* Contact & Footer */}
      <footer className="py-20 px-8 md:px-24 border-t border-white/10 bg-[#0a0a0a] text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight mb-2">Let's build something great.</h2>
            <p className="text-gray-400 font-light">Available for web development, AI, automation, and vibe coding projects.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
            <a 
              href="https://instagram.com/sheikh._abdullah._" 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <InstagramIcon className="w-4 h-4" />
              </div>
              <span>sheikh._abdullah._</span>
            </a>

            <a 
              href="mailto:for2188abd@gmail.com" 
              className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Mail className="w-4 h-4" />
              </div>
              <span>for2188abd@gmail.com</span>
            </a>

            <a 
              href="tel:03182084022" 
              className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Phone className="w-4 h-4" />
              </div>
              <span>03182084022</span>
            </a>
          </div>

        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Abdullah Ibrahim. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Vibe Coded & Automated.</p>
        </div>
      </footer>
    </main>
  );
}
