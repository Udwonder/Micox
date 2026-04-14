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
    <nav className="bg-white border-b border-gray-200 py-4 transition-colors">
      <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src="https://i.imgur.com/N6sQPrq.png" alt="Micox Logo" className="h-24 w-24" referrerPolicy="no-referrer" />
        </Link>
        <div className="flex gap-6 items-center">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition ${
                location.pathname === link.path ? 'text-[#00B4D8]' : 'text-[#0A192F] hover:text-[#00B4D8]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button onClick={toggleTheme} className="p-2 rounded-full bg-gray-100 text-[#0A192F] hover:bg-gray-200">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
