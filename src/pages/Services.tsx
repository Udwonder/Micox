import { Bot, Code, Database, Zap } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function Services() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A192F] text-[#0A192F] dark:text-gray-300 font-sans py-40 transition-colors">
      <Helmet>
        <title>Our Services | AI Automation & Web Development | Micox</title>
        <meta name="description" content="Explore Micox's services, including automated website development, AI chatbot integration, database automation, and smart API solutions." />
        <meta name="keywords" content="web development services, AI automation services, chatbot integration, database automation, API integration" />
      </Helmet>
      <div className="container mx-auto px-6">
        <div className="mb-20 relative rounded-3xl overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
            alt="Team collaborating on expertise" 
            className="w-full h-96 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#0A192F]/30"></div>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-20 text-center text-[#0A192F] dark:text-white">Our Expertise</h1>
        
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          {[
            { title: 'Automated Website & Landing Page Development', description: 'Building highly responsive, visually stunning frontend web applications.', icon: Code, img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2070&auto=format&fit=crop' },
            { title: 'AI Workflow & Chatbot Integration', description: 'Integrating intelligent workflows, AI chatbots, and smart scheduling systems.', icon: Bot, img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop' },
            { title: 'Database & CRM Automation', description: 'Implementing systems that help businesses optimize their workflows and reduce manual tasks.', icon: Database, img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop' },
            { title: 'Smart API Integration', description: 'Translating complex operations into automated digital assets.', icon: Zap, img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop' },
          ].map((service, i) => (
            <div key={i} className="bg-gray-50 dark:bg-[#112240] p-12 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-[#00B4D8] transition-all duration-300 hover:scale-105 hover:shadow-xl flex flex-col gap-6">
              <div className="relative rounded-xl overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-[#0A192F]/20"></div>
              </div>
              <service.icon className="text-[#00B4D8]" size={50} />
              <h3 className="text-3xl font-semibold text-[#0A192F] dark:text-white">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-[#112240] border border-[#00B4D8] p-16 rounded-3xl text-center">
          <h2 className="text-4xl font-bold mb-8 text-[#0A192F] dark:text-white">The "Micox" Difference</h2>
          <p className="text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12">
            We provide affordable, automated tech setups for startups across Nigeria, ensuring scalability and efficiency.
          </p>
          <Link to="/contact" className="bg-[#00B4D8] text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-opacity-90 transition">
            Discuss Your Project
          </Link>
        </div>
      </div>
    </div>
  );
}
