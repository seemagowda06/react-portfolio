import { Mail, Linkedin, Github, MapPin } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'seemamt23@gmail.com',
      link: 'mailto:seemamt23@gmail.com',
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      value: 'View Profile →',
      link: 'https://www.linkedin.com/in/seema-mt-377442213/',
    },
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      value: 'View Profile →',
      link: 'https://github.com/seemagowda06',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Bengaluru, India',
      link: null,
    },
  ];

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">Get In Touch</h2>

      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          I'm currently open to new opportunities and interesting projects. Whether you have a
          question or just want to say hi, feel free to reach out!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {contactInfo.map((item, index) => (
          <div key={index} className="card p-6 hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-4">
              <div className="text-primary-600 dark:text-primary-400">{item.icon}</div>
              <div className="flex-1 text-left">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{item.label}</p>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 dark:text-gray-100 hover:text-primary-600 dark:hover:text-primary-400 transition-colors break-all"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-gray-900 dark:text-gray-100">{item.value}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Contact;
