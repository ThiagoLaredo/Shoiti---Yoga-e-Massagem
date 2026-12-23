import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AOY_ASSETS} from '../data/studioData';
import type {AppRoute} from '../lib/seo';

interface NavItem {
  label: string;
  route: AppRoute;
  hash?: string;
  href: string;
  activeAccent?: 'blue' | 'gold';
}

const NAV_LINKS: NavItem[] = [
  {
    label: 'Yoga e Movimento',
    route: '/yoga-e-movimento',
    href: '/yoga-e-movimento',
    activeAccent: 'blue',
  },
  {
    label: 'Massagens',
    route: '/massagens',
    href: '/massagens',
    activeAccent: 'gold',
  },
  {label: 'Biografia', route: '/', hash: 'biografia', href: '/#biografia'},
  {label: 'Depoimentos', route: '/', hash: 'depoimentos', href: '/#depoimentos'},
  {label: 'Contato', route: '/', hash: 'contato', href: '/#contato'},
];

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onBookClick: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  onBookClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(item.route, item.hash);
  };

  const headerThemeClass =
    currentRoute === '/yoga-e-movimento'
      ? 'bg-[#E2F2F7]/94 border-[#B7D8E2]'
      : currentRoute === '/massagens'
        ? 'bg-[#FCF3DF]/94 border-[#E4D1A7]'
        : 'bg-[#EBF0E8]/94 border-[#D5DDD0]';

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-200 ${headerThemeClass}`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official AOY Logo Mark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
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
          className="hidden md:flex items-center gap-4 lg:gap-5 text-[14px] font-medium text-[#454C44]"
        >
          {NAV_LINKS.map((item) => {
            const isActivePage =
              !item.hash && item.route !== '/' && currentRoute === item.route;
            const activeTint =
              item.activeAccent === 'blue'
                ? 'bg-[#70C3DC]'
                : item.activeAccent === 'gold'
                  ? 'bg-[#FFBA47]'
                  : 'bg-[#171A17]';

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActivePage ? 'page' : undefined}
                className={`group relative inline-flex items-center justify-center whitespace-nowrap shrink-0 px-2.5 py-1.5 hover:text-[#171A17] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A17] rounded-sm ${
                  isActivePage ? 'text-[#171A17]' : ''
                }`}
              >
                <img
                  src={AOY_ASSETS.pinceladaFaixaDensaPreta}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[135%] max-w-none h-7 object-contain transition-all duration-200 ${
                    isActivePage
                      ? 'opacity-[0.12] scale-100'
                      : 'opacity-0 scale-90 group-hover:opacity-[0.14] group-hover:scale-100 group-focus-visible:opacity-[0.14] group-focus-visible:scale-100'
                  }`}
                />
                <span className="relative z-10">{item.label}</span>
                {isActivePage && (
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-2.5 right-2.5 h-0.5 rounded-full ${activeTint}`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#agendamento"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onBookClick();
            }}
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
            {NAV_LINKS.map((item) => {
              const isActivePage =
                !item.hash && item.route !== '/' && currentRoute === item.route;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActivePage ? 'page' : undefined}
                  className={`py-2 text-base font-medium border-b border-[#D5DDD0]/70 last:border-b-0 flex items-center gap-2.5 ${
                    isActivePage ? 'text-[#171A17]' : 'text-[#454C44]'
                  }`}
                >
                  {isActivePage && (
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${
                        item.activeAccent === 'blue'
                          ? 'bg-[#70C3DC]'
                          : 'bg-[#FFBA47]'
                      }`}
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href="/#agendamento"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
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
