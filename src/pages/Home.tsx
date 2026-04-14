import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  const headerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A192F] font-sans transition-colors">
      <Helmet>
        <title>Micox | Intelligent Web Platforms & AI Automation</title>
        <meta name="description" content="Micox specializes in building fast, automated digital operations for businesses. We integrate intelligent workflows, AI chatbots, and smart scheduling systems." />
        <meta name="keywords" content="web development, AI automation, chatbot integration, digital operations, SME websites, business automation" />
      </Helmet>
      <header ref={headerRef} className="relative min-h-[90vh] flex items-center justify-center text-center px-6 overflow-hidden">
        {/* Background Image Overlay */}
        <motion.div 
          style={{ y, backgroundImage: 'url("https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop")' }}
          className="absolute inset-0 bg-cover bg-center z-0 scale-110"
        >
          <div className="absolute inset-0 bg-[#0A192F]/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white dark:to-[#0A192F]"></div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-8 text-[#0A192F] dark:text-white leading-tight"
          >
            Put your business operations on autopilot
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-200 mb-12 leading-relaxed"
          >
            We specialize in building fast, automated digital operations for businesses. We integrate intelligent workflows, AI chatbots, and smart scheduling systems into custom-built frontend websites to eliminate repetitive tasks and increase operational efficiency.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-[#00B4D8] text-white px-10 py-5 rounded-full font-semibold flex items-center gap-3 hover:bg-opacity-90 transition text-lg"
            >
              Put your business on autopilot <ArrowRight size={22} />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/services" className="bg-transparent text-[#0A192F] dark:text-white border border-[#0A192F] dark:border-white px-10 py-5 rounded-full font-semibold hover:bg-[#0A192F] dark:hover:bg-white hover:text-white dark:hover:text-[#0A192F] transition text-lg inline-block">
                Explore Services
              </Link>
            </motion.div>
          </div>
        </div>
      </header>

      <section className="py-40 bg-white dark:bg-[#0A192F]">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-5xl font-bold mb-20 text-center text-[#0A192F] dark:text-white">Client Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { quote: "Micox transformed our operations. The AI automation is a game changer.", name: "Sarah Johnson, CEO of TechStart" },
              { quote: "The website they built is not just beautiful, it's a powerful tool for our business.", name: "David Adeyemi, Founder of AgriFlow" },
            ].map((testimonial, i) => (
              <div key={i} className="bg-gray-50 dark:bg-[#112240] p-10 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <p className="text-xl text-gray-700 dark:text-gray-300 italic mb-6">"{testimonial.quote}"</p>
                <p className="font-bold text-[#00B4D8]">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40 bg-[#0A192F] text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-5xl font-bold mb-20 text-center">Why Partner With Micox?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'AI-Driven Efficiency', description: 'We integrate intelligent AI workflows that automate repetitive tasks, allowing your team to focus on high-value growth.' },
              { title: 'Scalable Digital Platforms', description: 'Our custom-built web applications are designed to grow with your business, ensuring performance and reliability.' },
              { title: 'Customized Automation', description: 'We don\'t believe in one-size-fits-all. We tailor our automation and chatbot solutions to your specific business needs.' },
            ].map((item, i) => (
              <div key={i} className="bg-[#112240] p-8 rounded-2xl border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 text-[#00B4D8]">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
