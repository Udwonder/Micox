import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ isDark }: { isDark: boolean }) {
  return (
    <footer className={`${isDark ? 'bg-[#0A192F] text-white' : 'bg-gray-50 text-[#0A192F]'} py-20 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-4">
          <img src="https://i.imgur.com/N6sQPrq.png" alt="Micox Logo" className={`h-[8.75rem] w-[8.75rem] ${isDark ? 'invert' : ''}`} referrerPolicy="no-referrer" />
          <p className="text-gray-500">Intelligent Web Platforms & AI Automation.</p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6">Pages</h3>
          <div className="flex flex-col gap-3">
            <Link to="/" className="hover:text-[#00B4D8]">Home</Link>
            <Link to="/about" className="hover:text-[#00B4D8]">About Us</Link>
            <Link to="/services" className="hover:text-[#00B4D8]">Services</Link>
            <Link to="/contact" className="hover:text-[#00B4D8]">Contact</Link>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-6">Contact</h3>
          <div className="text-gray-500 space-y-3">
            <p className="flex items-center gap-2"><Mail size={18} /> mayr.ark.s9@gmail.com</p>
            <p className="flex items-center gap-2"><Phone size={18} /> +2349160780349</p>
            <p className="flex items-center gap-2"><MapPin size={18} /> Kaduna, Nigeria</p>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-200 text-center text-gray-500">
        <p>
          Built with ❤️ by <a href="https://www.scaleupfoundation.org/" target="_blank" rel="noopener noreferrer" className="text-[#00B4D8] hover:underline font-semibold">Scaleup Foundation</a>
        </p>
      </div>
    </footer>
  );
}
