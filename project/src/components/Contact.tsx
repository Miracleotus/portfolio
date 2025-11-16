import { Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-gray-800">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-4xl font-bold mb-4">Get in touch</h2>
        <p className="text-gray-400 mb-12">Have a project in mind? Let's talk.</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-8">
              <a
                href="mailto:miracleruemu@gmail.com"
                className="flex items-center space-x-4 group text-gray-400 hover:text-blue-400 transition"
              >
                <Mail className="w-6 h-6 flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">miracleruemu@gmail.com</p>
                </div>
              </a>

              <a
                href="https://github.com/miracleotus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 group text-gray-400 hover:text-blue-400 transition"
              >
                <Github className="w-6 h-6 flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <p className="text-sm text-gray-500">GitHub</p>
                  <p className="font-medium">github.com/miracleotus</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/miracle-otuyoma-b377822b9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 group text-gray-400 hover:text-blue-400 transition"
              >
                <Linkedin className="w-6 h-6 flex-shrink-0 group-hover:scale-110 transition" />
                <div>
                  <p className="text-sm text-gray-500">LinkedIn</p>
                  <p className="font-medium">Miracle Otuyoma</p>
                </div>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-3 text-white placeholder-gray-600 focus:border-gray-700 focus:outline-none transition"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-3 text-white placeholder-gray-600 focus:border-gray-700 focus:outline-none transition"
              />
            </div>

            <div>
              <textarea
                placeholder="Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full bg-gray-900 border border-gray-800 rounded px-4 py-3 text-white placeholder-gray-600 focus:border-gray-700 focus:outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition font-medium"
            >
              <span>Send message</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
