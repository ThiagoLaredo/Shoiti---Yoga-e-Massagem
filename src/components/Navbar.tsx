import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AOY_ASSETS} from '../data/studioData';

const NAV_LINKS = [
  {href: '#biografia', label: 'Biografia'},
  {href: '#praticas', label: 'Práticas'},
  {href: '#agendamento', label: 'Agendamento'},
  {href: '#depoimentos', label: 'Depoimentos'},
  {href: '#contato', label: 'Contato'},
];

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({onBookClick}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EBF0E8]/94 backdrop-blur-md border-b border-[#D5DDD0]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official AOY Logo Mark */}
        <a
          href="#inicio"
          aria-label="AOY — Art of Yoga, início"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17] rounded-sm"
        >
          <img
            src={AOY_ASSETS.logoPrincipalPreto}
            alt="AOY — Art of Yoga"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Zone 2: 5 concise single-line text links with brand dry-brush texture hover */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-5 text-[14px] font-medium text-[#454C44]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative inline-flex items-center justify-center whitespace-nowrap shrink-0 px-2.5 py-1.5 hover:text-[#171A17] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17] rounded-sm"
            >
              <img
                src={AOY_ASSETS.texturaPreto1}
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] max-w-none h-7 object-contain opacity-0 scale-90 group-hover:opacity-[0.14] group-hover:scale-100 group-focus-visible:opacity-[0.14] group-focus-visible:scale-100 transition-all duration-200"
              />
              <span className="relative z-10">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#agendamento"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#EBF0E8] bg-[#171A17] hover:bg-[#2B302B] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171A17]"
          >
            Agendar
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#171A17] hover:bg-[#DCE3D7] rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D5DDD0] bg-[#EBF0E8] px-6 py-5">
          <nav aria-label="Menu móvel" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#171A17] border-b border-[#D5DDD0]/70 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#agendamento"
              onClick={() => {
                handleLinkClick();
                onBookClick();
              }}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#EBF0E8] bg-[#171A17] hover:bg-[#2B302B] rounded-md transition-colors"
            >
              Agendar sessão
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
