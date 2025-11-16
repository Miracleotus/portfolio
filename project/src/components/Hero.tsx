import { Github, Linkedin, Mail, ExternalLink, Twitter } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 max-w-7xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-6">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                Miracle <span className="text-blue-400">Otuyoma</span>
              </h1>
              <p className="text-xl text-gray-400">
                Backend Developer | Java | Spring Boot | Microservices
              </p>
            </div>

            <p className="text-gray-500 leading-relaxed mb-8">
              Experienced backend developer with 2+ years building scalable microservices and RESTful APIs.
              Proficient in Java, Spring Boot, and modern development tools. I craft high-performance systems
              that power reliable products.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="https://github.com/miracleotus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/miracle-otuyoma-b377822b9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://x.com/miracleotus?s=21"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition"
              >
                <Twitter className="w-5 h-5" />
                <span>X</span>
              </a>
              <a
                href="mailto:miracleruemu@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-blue-400 transition"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
            </div>

            <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition">
              <span>View my work</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="relative hidden md:block">
            <div className="aspect-square rounded-lg border border-gray-800 overflow-hidden">
              <img
                src="/Image (2).jpeg"
                alt="Miracle Otuyoma"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
