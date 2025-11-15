import React from 'react';

const Navbar = () => {
  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-charcoal bg-opacity-90 z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">
        <div className="text-orange font-bold text-xl font-poppins cursor-pointer select-none">
          VyomGarud
        </div>
        <ul className="hidden md:flex space-x-8 text-white font-inter text-lg">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => handleClick(e, id)}
                className="hover:text-orange transition-colors duration-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

