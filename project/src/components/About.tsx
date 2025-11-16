import { Award, Code2, Zap } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold mb-12">About</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-gray-400 leading-relaxed mb-6">
              I'm a backend developer with 2+ years of hands-on experience designing and implementing
              scalable microservices and RESTful APIs. I'm passionate about building clean, maintainable
              code and improving system performance.
            </p>

            <p className="text-gray-400 leading-relaxed mb-6">
              I specialize in Java, Spring Boot, microservices architecture, and database management.
              With strong understanding of system architecture, CI/CD pipelines, and containerized deployments,
              I craft high-performance backend systems that power reliable products.
            </p>

            <p className="text-gray-400 leading-relaxed">
              Beyond backend development, I'm proficient in HTML, CSS, JavaScript, and modern development
              tools. Currently based in Lagos, Nigeria, I'm always exploring new technologies and
              contributing to building better systems.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border border-gray-800 p-6 rounded-lg hover:border-gray-700 transition">
              <Award className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold mb-2">Experience</h3>
              <p className="text-gray-500 text-sm">2+ years building scalable backend systems</p>
            </div>

            <div className="border border-gray-800 p-6 rounded-lg hover:border-gray-700 transition">
              <Code2 className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold mb-2">Expertise</h3>
              <p className="text-gray-500 text-sm">Java, Spring Boot, Microservices, REST APIs</p>
            </div>

            <div className="border border-gray-800 p-6 rounded-lg hover:border-gray-700 transition">
              <Zap className="w-6 h-6 text-blue-400 mb-3" />
              <h3 className="font-semibold mb-2">Focus</h3>
              <p className="text-gray-500 text-sm">Clean code, performance, scalability, DevOps</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
