const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['Angular', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Material-UI', 'Kendo UI', 'Redux'],
    },
    {
      category: 'Backend & Databases',
      skills: ['.NET Core (C#)', 'Python FastAPI', 'RESTful APIs', 'SQL Server', 'MySQL', 'Azure Cosmos DB'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Microsoft Azure', 'Azure AD B2C', 'MSAL', 'OAuth 2.0', 'Azure DevOps', 'CI/CD', 'Git'],
    },
    {
      category: 'Tools & Integrations',
      skills: ['Webpack', 'Jest', 'Figma', 'Jira', 'OneDrive Picker API', 'PSPDFKit', 'Outlook Calendar API'],
    },
  ];

  return (
    <section id="skills" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <h2 className="section-title">Skills & Technologies</h2>

      <div className="max-w-4xl mx-auto">
        {skillCategories.map((category, index) => (
          <div key={index} className="mb-12 last:mb-0">
            <h3 className="text-2xl font-semibold mb-6 text-primary-600 dark:text-primary-400">
              {category.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {category.skills.map((skill, i) => (
                <div key={i} className="card p-4 text-center hover:scale-105 transition-transform">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;