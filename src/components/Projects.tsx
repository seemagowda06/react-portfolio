import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'Aiden — Enterprise Compliance Dashboard',
      description:
        'Built a responsive real-time compliance dashboard with endpoint tracking, role-based access controls, and an admin portal for package management. Reduced endpoint config time by 50% and boosted issue response rates by 32%.',
      tech: ['React.js 17', 'TypeScript', 'Redux', 'ApexCharts', 'Azure AD B2C', 'Material-UI'],
      image: 'https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Aiden+Dashboard',
    },
    {
      title: 'AI Chat Platform',
      description:
        'Designed and built a dynamic chat UI with real-time conversational experiences, document upload & AI-driven analysis (PDF/DOCX), persistent chat history, and user feedback mechanisms.',
      tech: ['React.js 19', 'TypeScript', 'Python FastAPI', 'OpenAI APIs', 'Azure MSAL', 'Auth0'],
      image: 'https://via.placeholder.com/600x400/0ea5e9/ffffff?text=AI+Chat+Platform',
    },
    {
      title: 'Computershare — Board Portal',
      description:
        'Led Angular 11→17 migration for an enterprise board portal with secure document management, Microsoft 365 integration, meeting scheduling via Outlook Calendar, and PDF annotation with PSPDFKit.',
      tech: ['Angular 17', 'Kendo UI', 'Azure AD SSO', 'OneDrive API', 'PSPDFKit', '.NET Core 8'],
      image: 'https://via.placeholder.com/600x400/0ea5e9/ffffff?text=Computershare+Portal',
    },
  ];

  return (
    <section id="projects" className="section-container">
      <h2 className="section-title">Featured Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="card overflow-hidden hover:-translate-y-2 transition-transform">
            <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-sm bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <Github size={20} /><span>Code</span>
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                    <ExternalLink size={20} /><span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;