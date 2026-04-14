import { Helmet } from 'react-helmet-async';

export default function About() {
  return (
    <div className="min-h-screen bg-white text-[#0A192F] font-sans transition-colors">
      <Helmet>
        <title>About Micox | Our Mission, Vision, and Goals</title>
        <meta name="description" content="Learn about Micox, our mission to empower businesses with intelligent digital workflows, and our vision for AI automation solutions in Africa." />
        <meta name="keywords" content="about micox, mission, vision, AI automation, digital transformation, Nigeria startups" />
      </Helmet>
      <div className="relative pt-16 pb-20">
        <div 
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop")' }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
        <h1 className="relative z-10 text-5xl md:text-6xl font-bold text-center text-[#0A192F]">About Us</h1>
      </div>
      <div className="max-w-4xl mx-auto px-6 space-y-32 pb-40">
        <section className="relative p-12 rounded-3xl bg-white border border-gray-100 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#00B4D8]">Mission</h2>
          <p className="text-[#0A192F] text-xl leading-relaxed">To empower businesses with intelligent digital workflows and automated web platforms that handle the heavy lifting, allowing owners to focus on growth.</p>
        </section>
        <section className="relative p-12 rounded-3xl bg-white border border-gray-100 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#00B4D8]">Vision</h2>
          <p className="text-[#0A192F] text-xl leading-relaxed">To become a top-tier provider of accessible AI automation solutions for startups and small-to-medium enterprises in Africa.</p>
        </section>
        
        <div className="my-12">
          <img 
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
            alt="Team collaborating on digital automation" 
            className="w-full h-96 object-cover rounded-3xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        </div>

        <section className="relative p-12 rounded-3xl bg-white border border-gray-100 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#00B4D8]">Goals and Objectives</h2>
          <ul className="list-disc list-inside text-[#0A192F] text-xl space-y-4 leading-relaxed">
            <li>To build websites that are not just digital flyers, but active automation hubs for businesses.</li>
            <li>To integrate custom AI models, auto-responders, and operations workflows into everyday business sites.</li>
            <li>To provide affordable, automated tech setups for startups across Nigeria.</li>
          </ul>
        </section>
        <section className="relative p-12 rounded-3xl bg-white border border-gray-100 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#00B4D8]">Target Audience</h2>
          <p className="text-[#0A192F] text-xl leading-relaxed">Startup founders, small-to-medium enterprises (SMEs), and operations managers who need to scale their digital infrastructure while keeping manual labor low.</p>
        </section>
      </div>
    </div>
  );
}
