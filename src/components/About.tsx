import { Code2, Rocket, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={32} />,
      title: 'Frontend Specialist',
      description:
        'Crafting pixel-perfect, responsive UIs with Angular, React.js, and TypeScript — with a focus on performance, accessibility, and great user experience.',
    },
    {
      icon: <Rocket size={32} />,
      title: 'Performance-Driven',
      description:
        'Improved app load times by 35% with Redux optimizations, cut endpoint config time by 50% via automation, and boosted issue response rates by 32%.',
    },
    {
      icon: <Users size={32} />,
      title: 'Team Player',
      description:
        'Collaborated across Agile teams on enterprise products, mentored junior engineers, and consistently delivered high-quality solutions under real-world constraints.',
    },
  ];

  return (
    <section id="about" className="section-container bg-gray-50 dark:bg-gray-800/50">
      <h2 className="section-title">About Me</h2>

      <div className="max-w-3xl mx-auto mb-12">
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          I'm a Software Engineer at Spurtree Technologies with 3.7 years of experience building
          responsive, scalable web applications. My core expertise is in frontend development —
          Angular, React.js, TypeScript, and JavaScript — with a strong focus on UI/UX quality,
          state management, and cloud integration with Microsoft Azure.
        </p>
       <p className="text-lg text-gray-700 dark:text-gray-300">
  I also have hands-on backend experience with .NET Core (C#) — notably building AI-powered barcode
  scanning and equipment scan features using AIDOC Intelligence as part of the Radar project.
  This cross-stack exposure helps me collaborate effectively with backend teams and deliver
  complete, production-ready features. Outside of work, I enjoy painting, sports, and exploring new technologies.
</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {highlights.map((item, index) => (
          <div key={index} className="card p-6 text-center hover:-translate-y-1 transition-transform">
            <div className="text-primary-600 dark:text-primary-400 mb-4 flex justify-center">
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;