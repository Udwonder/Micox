import { Helmet } from 'react-helmet-async';

export default function Contact() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A192F] text-[#0A192F] dark:text-gray-300 font-sans transition-colors">
      <Helmet>
        <title>Contact Micox | Get in Touch for AI Automation</title>
        <meta name="description" content="Contact Micox to discuss your web development and AI automation needs. We are ready to help your business scale." />
        <meta name="keywords" content="contact micox, web development inquiry, AI automation consultation, business automation" />
      </Helmet>
      
      <div className="relative py-24 bg-[#0A192F] text-white text-center">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=2070&auto=format&fit=crop")' }}
        ></div>
        <h1 className="relative z-10 text-5xl md:text-6xl font-bold mb-6">Connect with Micox</h1>
        <p className="relative z-10 text-xl text-gray-300 max-w-2xl mx-auto">Let's build something intelligent together. Reach out to discuss your project.</p>
      </div>

      <div className="container mx-auto px-6 py-40 max-w-6xl grid md:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <img 
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070&auto=format&fit=crop" 
            alt="Team collaboration" 
            className="w-full h-80 object-cover rounded-3xl shadow-xl"
            referrerPolicy="no-referrer"
          />
          <div className="bg-gray-50 dark:bg-[#112240] p-10 rounded-3xl border border-gray-100 dark:border-gray-800 space-y-4">
            <h2 className="text-2xl font-bold text-[#0A192F] dark:text-white">Contact Info</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300"><strong>Email:</strong> mayr.ark.s9@gmail.com</p>
            <p className="text-lg text-gray-600 dark:text-gray-300"><strong>Founder:</strong> MayrArk</p>
            <p className="text-lg text-gray-600 dark:text-gray-300"><strong>Phone:</strong> +2349160780349</p>
            <p className="text-lg text-gray-600 dark:text-gray-300"><strong>Address:</strong> Kaduna, Nigeria</p>
          </div>
        </div>
        
        <form className="bg-white dark:bg-[#112240] p-12 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
          <h2 className="text-3xl font-bold mb-6 text-[#0A192F] dark:text-white">Send a Message</h2>
          <input type="text" placeholder="Name" className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0A192F] focus:border-[#00B4D8] outline-none transition" required />
          <input type="email" placeholder="Email" className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0A192F] focus:border-[#00B4D8] outline-none transition" required />
          <textarea placeholder="Message" className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0A192F] focus:border-[#00B4D8] outline-none transition" rows={5} required></textarea>
          <button type="submit" className="w-full bg-[#00B4D8] text-white p-5 rounded-xl font-bold text-lg hover:bg-opacity-90 transition shadow-lg">Send Message</button>
        </form>
      </div>
    </div>
  );
}
