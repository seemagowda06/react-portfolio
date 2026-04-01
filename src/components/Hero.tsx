import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16">
      <div className="section-container text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-4xl font-bold">
            SM
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
            Seema M T
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-4">
          Software Engineer
        </p>

<p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12">
  3.7 years of experience building responsive web applications with Angular, React.js, and TypeScript.
  Focused on crafting scalable UIs, seamless API integrations, and cloud-connected experiences on Azure.
  Also experienced in .NET Core (C#) backend development, including AI-powered barcode scanning and
  equipment tracking with AIDOC Intelligence.
</p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a href="#contact" className="btn-primary">
            <Mail size={20} />
            Get In Touch
          </a>
          <a href="/resume.pdf" className="btn-secondary" download>
            <Download size={20} />
            Download Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a href="https://github.com/seemagowda06" target="_blank" rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="GitHub">
            <Github size={28} />
          </a>
          <a href="https://www.linkedin.com/in/seema-mt-377442213/" target="_blank" rel="noopener noreferrer"
            className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="LinkedIn">
            <Linkedin size={28} />
          </a>
          <a href="mailto:seemamt23@gmail.com"
            className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors" aria-label="Email">
            <Mail size={28} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;