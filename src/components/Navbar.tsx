import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ toggleTheme, isDark }: { toggleTheme: () => void; isDark: boolean }) {
  const location = useLocation();
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`${isDark ? 'bg-[#0A192F]' : 'bg-white'} border-b ${isDark ? 'border-gray-800' : 'border-gray-200'} py-4 transition-colors`}>
      <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src="https://i.imgur.com/N6sQPrq.png" alt="Micox Logo" className={`h-24 w-24 ${isDark ? 'invert' : ''}`} referrerPolicy="no-referrer" />
        </Link>
        <div className="flex gap-6 items-center">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition ${
                location.pathname === link.path ? 'text-[#00B4D8]' : isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-[#0A192F]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button onClick={toggleTheme} className={`p-2 rounded-full ${isDark ? 'bg-[#112240] text-white' : 'bg-gray-200 text-[#0A192F]'}`}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
