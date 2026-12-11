import Image from "next/image"
const projects = [
  {
    title: "VICOMOT",
    subtitle: "Markerless Computer-Vision Exergame for Pediatric Rehabilitation",
    description:
      "Offline desktop rehabilitation platform that virtualizes standardized upper-limb clinical assessments—Box and Block Test, Nine-Hole Peg Test, and JTHFT Stacking Checkers—while capturing 100 Hz 3D hand kinematics and joint angles for clinical usability trials at INSN San Borja and ARIE.",
    tags: ["Unity", "C#", "Python", "MediaPipe", "OpenCV", "Biomechanics"],
    youtubeId: "pZEXpAL33ls",
  },
  {
    title: "REMOTFIN",
    subtitle: "Immersive VR Hand-Tracking Therapy on Meta Quest Pro",
    description:
      "Virtual reality application designed for pediatric fine motor skills rehabilitation using controller-free native hand tracking on Meta Quest Pro, translating therapeutic grasping, pinching, and object-manipulation exercises into engaging interactive tasks.",
    tags: ["Unity", "C#", "Meta Quest Pro", "Hand Tracking", "VR"],
    youtubeId: "nM2kKdhNL18",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b0c10] text-slate-300 font-sans selection:bg-amber-700/40 selection:text-amber-200 relative">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-slate-800/10 to-transparent pointer-events-none z-0"></div>

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 flex justify-center items-center opacity-10">
        <div className="absolute w-[2px] h-[150vh] bg-gradient-to-b from-transparent via-cyan-400 to-transparent rotate-45 shadow-[0_0_15px_rgba(34,211,238,1)] blur-[1px]"></div>
        <div className="absolute w-[1px] h-[150vh] bg-gradient-to-b from-transparent via-cyan-300 to-transparent -rotate-12 translate-x-40 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
        <div className="absolute w-[3px] h-[150vh] bg-gradient-to-b from-transparent via-blue-500 to-transparent rotate-[60deg] -translate-x-60 opacity-50 blur-[2px]"></div>
      </div>

      <main className="max-w-3xl mx-auto px-6 py-12 relative z-10">
        <nav className="flex justify-center space-x-6 text-sm font-medium mb-24 tracking-wider uppercase text-slate-500">
          <a href="#about" className="hover:text-amber-400 transition-colors">about me</a>
          <a href="#experience" className="hover:text-amber-400 transition-colors">experience</a>
          <a href="#projects" className="hover:text-amber-400 transition-colors">projects</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">contact me</a>
        </nav>

        <section className="flex flex-col items-center text-center mb-32">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-900 rounded-full flex items-center justify-center mb-6 border border-amber-500/30 shadow-[0_0_15px_rgba(217,119,6,0.2)]">
            <span className="text-2xl text-amber-100">✧</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-100 mb-4 tracking-tight">
            welcome.
          </h1>
          <p className="text-slate-400 mb-8 italic text-lg">
            I develop software, virtual reality, and interactive experiences.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:aaron.huamand@pucp.edu.pe"

              className="flex items-center px-5 py-2 bg-[#12141a] hover:bg-amber-900/20 border border-slate-700 hover:border-amber-500/50 rounded-full text-sm transition-all text-slate-300 hover:text-amber-200 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            >
              <span className="mr-2">✉</span> contact me
            </a>

            <a
              href="https://www.linkedin.com/in/aaron-huaman-dalens-69908925a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-5 py-2 bg-[#12141a] hover:bg-amber-900/20 border border-slate-700 hover:border-amber-500/50 rounded-full text-sm transition-all text-slate-300 hover:text-amber-200 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            >
              <svg className="w-4 h-4 mr-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              linkedin
            </a>

            <a
              href="https://github.com/AaronHD10"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-5 py-2 bg-[#12141a] hover:bg-amber-900/20 border border-slate-700 hover:border-amber-500/50 rounded-full text-sm transition-all text-slate-300 hover:text-amber-200 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
            >
              <svg className="w-4 h-4 mr-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              github
            </a>
          </div>
        </section>

        <section id="about" className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-100 mb-8 flex items-center border-b border-slate-800 pb-4">
            <span className="mr-3 text-amber-500">📖</span> / about me
          </h2>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 space-y-5 text-slate-400 leading-relaxed text-sm">
              <p>
                My name is Aaron Huaman Dalens. I am a <span className="text-amber-400 font-medium">Biomedical Engineer</span> graduated from PUCP and UPCH in Lima, Peru.
              </p>
              <p>
                I specialize in signal processing, biomechanics, and the development of technologies for motor rehabilitation. I enjoy building tools that bridge software with the physical world.
              </p>

              <div className="bg-[#12141a] p-4 rounded-lg border border-slate-800/50 mt-4 shadow-inner">
                <p className="text-slate-200 font-medium mb-3">Allomantic Arts & Technologies:</p>
                <div className="grid grid-cols-2 gap-2 text-amber-100/70">
                  <ul className="list-disc list-inside space-y-1 marker:text-amber-600">
                    <li>C# & Unity</li>
                    <li>Python</li>
                    <li>OpenCV & MediaPipe</li>
                  </ul>
                  <ul className="list-disc list-inside space-y-1 marker:text-amber-600">
                    <li>FastAPI</li>
                    <li>MATLAB</li>
                    <li>SQL</li>
                  </ul>
                </div>
              </div>

              <p className="pt-4 italic border-l-2 border-amber-600/30 pl-4">
                When I&apos;m not burning copper to focus on coding, I enjoy immersing myself in reading books, playing video games, singing, playing the guitar, and dancing.
              </p>
            </div>

            <div className="w-full md:w-56 shrink-0">
              <div className="aspect-[3/4] relative rounded-md overflow-hidden bg-[#12141a] border-2 border-slate-800 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <Image
                  src="/fotoperfil.jpeg"
                  alt="Aaron Huaman Dalens"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-center items-center my-16 opacity-60 w-full pointer-events-none">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
          <div className="w-2 h-2 mx-1 rotate-45 bg-cyan-100 border border-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
          <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
        </div>

        <section id="experience" className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-100 mb-10 flex items-center border-b border-slate-800 pb-4">
            <span className="mr-3 text-amber-500">⚙️</span> / experience
          </h2>

          <div className="relative border-l-2 border-slate-800 pl-8 ml-3">
            <div className="absolute w-3.5 h-3.5 bg-gradient-to-br from-amber-300 to-amber-600 rounded-full -left-[8px] top-2 shadow-[0_0_8px_rgba(217,119,6,0.6)]"></div>

            <div className="flex flex-col md:flex-row gap-4 md:gap-12">
              <div className="md:w-1/3 shrink-0">
                <h3 className="text-amber-400 font-bold text-lg font-serif tracking-wide">Software Developer</h3>
                <h4 className="text-slate-200 font-semibold text-base mt-1">National Institute of Child Health San Borja</h4>
                <p className="text-slate-500 text-sm mt-2 font-mono">Mar. 2025 - Mar. 2026</p>
              </div>

              <div className="md:w-2/3 text-slate-400 text-sm leading-relaxed space-y-4 mt-1 md:mt-0">
                <p>
                  Responsible for the frontend and backend development of two projects focused on fine motor skills rehabilitation in pediatric patients.
                </p>
                <p>
                  I developed and designed interactive computer vision exergames utilizing Unity, C#, MediaPipe, and Meta Quest. These tools assist in rehabilitation through different methods, including Computer Vision and Immersive Virtual Reality with hand tracking.
                </p>
                <p>
                  Additionally, I led the clinical implementation and usability testing at the institute, establishing experimental protocols and evaluating patient interaction using the SUS-C framework.
                </p>

                <div className="pt-4">
                  <a href="#projects" className="text-amber-500 hover:text-amber-300 transition-colors inline-flex items-center font-medium group uppercase text-xs tracking-widest">
                    uncover projects <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-center items-center my-16 opacity-60 w-full pointer-events-none">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
          <div className="w-2 h-2 mx-1 rotate-45 bg-cyan-100 border border-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
          <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
        </div>

        <section id="projects" className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-100 mb-10 flex items-center border-b border-slate-800 pb-4">
            <span className="mr-3 text-amber-500">🗡️</span> / projects
          </h2>

          <div className="space-y-12">
            {projects.map((project) => (
              <article
                key={project.title}
                className="bg-[#12141a]/90 border border-slate-800 hover:border-amber-500/40 rounded-lg p-6 transition-all shadow-[0_0_25px_rgba(0,0,0,0.45)]"
              >
                <div className="mb-4">
                  <h3 className="text-2xl font-serif font-bold text-amber-400 tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <div className="aspect-video w-full rounded-md overflow-hidden border border-slate-800 bg-black mb-5 shadow-inner">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${project.youtubeId}`}
                    title={`${project.title} demo video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-[#0b0c10] text-amber-200/80 border border-amber-600/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="flex justify-center items-center my-16 opacity-60 w-full pointer-events-none">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
          <div className="w-2 h-2 mx-1 rotate-45 bg-cyan-100 border border-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
          <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-cyan-200 shadow-[0_0_5px_rgba(165,243,252,0.5)]"></div>
        </div>

        <section id="contact" className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-slate-100 mb-8 flex items-center border-b border-slate-800 pb-4">
            <span className="mr-3 text-amber-500">✉️</span> / contact
          </h2>

          <div className="bg-[#12141a]/90 border border-slate-800 rounded-lg p-8 text-center shadow-[0_0_25px_rgba(0,0,0,0.45)]">
            <p className="text-slate-300 text-base mb-2 font-serif">
              Interested in collaborating on HealthTech, rehabilitation software, or R&amp;D projects?
            </p>
            <p className="text-slate-400 text-sm mb-8">
              Feel free to reach out directly via email or connect with me on LinkedIn and GitHub.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:aaron.huamand@pucp.edu.pe"
                className="flex items-center px-6 py-2.5 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/50 rounded-full text-sm font-medium transition-all text-amber-200 shadow-[0_0_15px_rgba(217,119,6,0.15)]"
              >
                <span className="mr-2">✉</span> Send an Email
              </a>

              <a
                href="https://www.linkedin.com/in/aaron-huaman-dalens-69908925a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-2.5 bg-[#0b0c10] hover:bg-amber-900/20 border border-slate-700 hover:border-amber-500/50 rounded-full text-sm transition-all text-slate-300 hover:text-amber-200"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/AaronHD10"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-6 py-2.5 bg-[#0b0c10] hover:bg-amber-900/20 border border-slate-700 hover:border-amber-500/50 rounded-full text-sm transition-all text-slate-300 hover:text-amber-200"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-800/80 pt-8 pb-6 text-center text-xs text-slate-500">
          <p className="font-serif italic text-slate-400 mb-2">
            &ldquo;There&apos;s always another secret.&rdquo;
          </p>
          <p>Aaron Huaman Dalens</p>
        </footer>
      </main>
    </div>
  );
}
