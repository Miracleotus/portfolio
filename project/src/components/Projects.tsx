import { ExternalLink } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'RideShare Backend API',
      description: 'Backend service for a ride-sharing platform featuring driver-rider matching, distance calculation, and fare estimation',
      tech: ['Spring Boot', 'MySQL', 'Google Maps API', 'JWT Auth'],
      link: 'https://github.com/miracleotus'
    },
    {
      title: 'E-Commerce Microservices App',
      description: 'Modular microservices architecture for products, orders, and payments with asynchronous communication',
      tech: ['Spring Cloud', 'RabbitMQ', 'PostgreSQL', 'Docker'],
      link: 'https://github.com/miracleotus'
    },
    {
      title: 'Ecommerce Platform Backend',
      description: 'Complete backend system for ecommerce with payment gateway integration, RBAC, and JWT authentication',
      tech: ['Java', 'Spring Boot', 'MySQL', 'Paystack API', 'Docker'],
      link: 'https://github.com/miracleotus'
    },
    {
      title: 'Nigeria Development Foundation',
      description: 'Led backend integration for multiple services including microservices migration reducing deployment time by 35%',
      tech: ['Spring Boot', 'RabbitMQ', 'AWS', 'CI/CD', 'GitHub Actions'],
      link: 'https://github.com/miracleotus'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold mb-12">Selected Work</h2>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              className="group border border-gray-800 p-6 md:p-8 rounded-lg hover:border-gray-700 hover:bg-gray-900/50 transition block"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold group-hover:text-blue-400 transition mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition flex-shrink-0 ml-4" />
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-gray-900 text-gray-400 rounded text-xs border border-gray-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
