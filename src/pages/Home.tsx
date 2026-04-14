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
        <title>Micox | Intelligent Web Platforms & AI Automation for Startups</title>
        <meta name="description" content="Micox empowers businesses with intelligent digital workflows, AI chatbots, and automated web platforms. Scale your startup efficiently with our custom AI automation solutions." />
        <meta name="keywords" content="AI automation, web development, chatbot integration, digital operations, SME websites, business automation, startup growth, Nigeria tech" />
      </Helmet>
      
      <header ref={headerRef} className="relative min-h-[95vh] flex items-center justify-center text-center px-6 overflow-hidden">
        {/* Background Image Overlay */}
        <motion.div 
          style={{ y, backgroundImage: 'url("https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop")' }}
          className="absolute inset-0 bg-cover bg-center z-0 scale-110"
        >
          <div className="absolute inset-0 bg-[#0A192F]/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto py-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-10 text-white leading-tight"
          >
            Scale Your Business with Intelligent Automation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 mb-16 leading-relaxed max-w-3xl mx-auto"
          >
            Micox builds fast, automated digital operations. We integrate intelligent workflows, AI chatbots, and smart scheduling systems into custom-built frontend websites to eliminate repetitive tasks and increase efficiency.
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <motion.button 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-[#00B4D8] text-white px-12 py-6 rounded-full font-semibold flex items-center gap-3 hover:bg-opacity-90 transition text-lg shadow-lg"
            >
              Start Automating <ArrowRight size={22} />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/services" className="bg-transparent text-white border border-white px-12 py-6 rounded-full font-semibold hover:bg-white hover:text-[#0A192F] transition text-lg inline-block">
                View Our Expertise
              </Link>
            </motion.div>
          </div>
        </div>
      </header>

      <section className="py-48 bg-white text-[#0A192F] transition-colors">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-5xl font-bold mb-32 text-center">Trusted by Growing Businesses</h2>
          <div className="grid md:grid-cols-2 gap-20">
            {[
              { quote: "Micox transformed our operations. The AI automation is a game changer.", name: "Sarah Johnson, CEO of TechStart" },
              { quote: "The website they built is not just beautiful, it's a powerful tool for our business.", name: "David Adeyemi, Founder of AgriFlow" },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-16 rounded-3xl border border-gray-100 shadow-lg">
                <p className="text-2xl text-[#0A192F] italic mb-10 leading-relaxed">"{testimonial.quote}"</p>
                <p className="font-bold text-[#00B4D8] text-lg">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-48 bg-white text-[#0A192F] transition-colors">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-5xl font-bold mb-32 text-center">Why Partner With Micox?</h2>
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { title: 'AI-Driven Efficiency', description: 'We integrate intelligent AI workflows that automate repetitive tasks, allowing your team to focus on high-value growth.' },
              { title: 'Scalable Digital Platforms', description: 'Our custom-built web applications are designed to grow with your business, ensuring performance and reliability.' },
              { title: 'Customized Automation', description: 'We don\'t believe in one-size-fits-all. We tailor our automation and chatbot solutions to your specific business needs.' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-12 rounded-3xl border border-gray-100 shadow-xl">
                <h3 className="text-3xl font-bold mb-8 text-[#00B4D8]">{item.title}</h3>
                <p className="text-[#0A192F] text-lg leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
