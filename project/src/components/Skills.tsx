export function Skills() {
  const skills = {
    'Languages & Frameworks': [
      'Java', 'JavaScript', 'SQL', 'Spring Boot',
      'JPA', 'Express.js', 'HTML/CSS'
    ],
    'Databases': [
      'MySQL', 'PostgreSQL', 'Redis'
    ],
    'Cloud & DevOps': [
      'Docker', 'AWS EC2/S3', 'Git', 'Maven',
      'CI/CD', 'GitHub Actions', 'Postman'
    ],
    'Architecture & Tools': [
      'REST APIs', 'Microservices', 'RabbitMQ',
      'JWT Authentication', 'Unit Testing (JUnit/Mockito)', 'RBAC'
    ]
  };

  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold mb-12">Skills</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-blue-400">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-900 text-gray-300 rounded text-sm border border-gray-800 hover:border-gray-700 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
