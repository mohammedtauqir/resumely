import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from '../ui/theme-toggle';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const LIGHT_THRESHOLD = 10;
  const SOLID_THRESHOLD = 200;

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLight = scrollY > LIGHT_THRESHOLD && scrollY <= SOLID_THRESHOLD;
  const isSolid = scrollY > SOLID_THRESHOLD;

  const headerBgClass = isSolid
    ? 'bg-black text-white shadow-md'
    : isLight
    ? 'bg-blue-50 dark:bg-black/70 text-black shadow-md'
    : 'bg-transparent';

  const brandTextClass = isSolid ? 'text-white' : 'text-gray-900 dark:text-white';
  const location = useLocation();
  const hideStartNow = location.pathname.startsWith('/resumebuilder');
  const hideTemplatesNav = location.pathname.startsWith('/resume-templates');
  const hideAboutNav = location.pathname.startsWith('/about');
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((s) => !s);

  return (
    <>
      <header className="sticky top-0 z-[100] grid w-full max-w-none lg:px-2 lg:pt-4 xl:px-6">
      <div id="js-pageHeader" className={`w-full max-w-[1400px] mx-auto grid grid-cols-[max-content_max-content] items-center justify-between gap-4 py-[10px] lg:grid-cols-[max-content_1fr_max-content] px-4 md:px-6 lg:px-8 md:py-3 transition-colors duration-200 ${headerBgClass} rounded-2xl`}>
        <Link to="/" className="rounded-m z-[40] grid grid-cols-[min-content_min-content] items-center justify-center gap-3 hover:opacity-90" aria-label="Home">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-transparent overflow-hidden flex items-center justify-center">
                <img src={`${import.meta.env.BASE_URL}resume-icon.svg`} alt="Resume icon" className="w-full h-full object-contain" loading="eager" />
              </div>
              <span className={`uppercase text-lg lg:text-2xl tracking-tight font-black ${brandTextClass} transition-colors`}>
                RESUMELY
              </span>
            </div>
        </Link>

        <div className="justify-end gap-6 text-xl tracking-[0.5px] hidden lg:flex">
          {!hideTemplatesNav && (
            <Link to="/resume-templates" className={`js-navlink p-3 hover:opacity-90 ${isSolid ? 'text-white' : 'text-gray-400'}`}>Resume Templates</Link>
          )}
          {!hideAboutNav && (
            <Link to="/about" className={`js-navlink p-3 hover:opacity-90 ${isSolid ? 'text-white' : 'text-gray-400'}`}>About</Link>
          )}
        </div>

        {/* mobile hamburger - visible on small screens; include mobile ThemeToggle before hamburger */}
        <div className="flex items-center lg:hidden justify-end">
          <div className="mr-2">
            <ThemeToggle />
          </div>
          <button aria-label="Open menu" onClick={toggleMobile} className="p-2 rounded-md text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-slate-800">
            <Menu />
          </button>
        </div>

        <div className="hidden lg:flex gap-4 items-center justify-self-end">
          <ThemeToggle />
          {!hideStartNow && (
            <Link
              to="/resumebuilder"
              className="hidden lg:inline-flex h-10 lg:h-12 bg-indigo-600 w-auto px-3.5 sm:px-5 lg:px-8 cursor-pointer touch-manipulation appearance-none items-center justify-center text-center rounded-lg border-none text-sm lg:text-base font-bold text-white focus-visible:outline-blue-600 hover:opacity-80 lg:rounded-xl"
            >
              <span className="text-center">Start now</span>
            </Link>
          )}
        </div>
      </div>
      </header>
      {/* mobile slide-over menu */}
    {mobileOpen && (
      <div className="fixed inset-0 z-[120]">
        <div className="absolute inset-0 bg-black/40" onClick={toggleMobile} />
        <div className="absolute top-0 right-0 h-full w-72 bg-white dark:bg-slate-900 p-6 shadow-xl transform transition-transform">
          <div className="flex items-center justify-between mb-6">
            <div className="font-bold text-lg">Menu</div>
            <button aria-label="Close menu" onClick={toggleMobile} className="p-2 rounded-md text-gray-700 dark:text-gray-200">
              <X />
            </button>
          </div>

          <nav className="flex flex-col gap-3">
            <Link to="/" onClick={toggleMobile} className="py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Home</Link>
            {!hideTemplatesNav && (
              <Link to="/resume-templates" onClick={toggleMobile} className="py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-slate-800">Resume Templates</Link>
            )}
            {!hideAboutNav && (
              <Link to="/about" onClick={toggleMobile} className="py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-slate-800">About</Link>
            )}
            {!hideStartNow && (
              <Link to="/resumebuilder" onClick={toggleMobile} className="mt-3 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded">Start now</Link>
            )}
          </nav>
        </div>
      </div>
    )}
    </>
  );
};