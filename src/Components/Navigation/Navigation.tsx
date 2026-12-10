import './Navigation.css';
import Logo from '../../assets/Navi-logo.svg';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';

const routes = [
  { label: 'About', href: '/about' },
  { label: 'Tools & Technologies', href: '/techandtools' },
  { label: 'NetSuite', href: '/netsuite' },
  { label: 'Projects', href: '/projects' },
  { label: 'Location', href: '/location' },
];

const linkBase =
  'font-poppins text-base sm:text-lg md:text-2xl px-4 py-2 sm:py-3 text-center transition-colors duration-300';
const linkIdle = 'text-[#F5F5F5] hover:text-warmAmber';

const Navigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="flex flex-col sm:flex-row bg-midGray" aria-label="Main">
      {/* Logo + Brand */}
      <div className="flex flex-row items-center justify-center pr-6 pl-4 sm:px-4 py-2 border-b-2 sm:border-b-0 sm:border-r-2 border-softWhite">
        <div className="w-9 pt-1">
          <Link to="/">
            <img src={Logo} alt="Nines九 logo, go to home page" />
          </Link>
        </div>
        <Link to="/" className="ml-2 text-xl sm:text-2xl font-bold text-myOrange">
          Nines九
        </Link>
      </div>
      {/* Links */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap">
        {routes.map(({ label, href }) => {
          const isActive = location.pathname === href;
          return (
            <Link
              key={label}
              to={href}
              aria-current={isActive ? 'page' : undefined}
              className={`${linkBase} ${isActive ? 'text-[#FF6B00] font-semibold' : linkIdle}`}
            >
              {label}
            </Link>
          );
        })}
        <a href={`mailto:${profile.email}`} className={`${linkBase} ${linkIdle}`}>
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
