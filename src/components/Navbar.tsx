import { useState } from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { NavLink } from './navigation/NavLink';
import { MobileMenu } from './navigation/MobileMenu';
import { Button } from './ui/Button';
import { Logo } from './ui/Logo';
import { IconButton } from './ui/IconButton';
import { useLanguage } from '@/lib/i18n';

const NAV_ITEMS = [
  { key: 'home', href: '/' },
  { key: 'industrial', href: '/case-studies' },
  { key: 'luxuryVillas', href: '/services' },
  { key: 'inbound', href: '/get-started' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
] as const;

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, locale, toggle } = useLanguage();

  const navItems = NAV_ITEMS.map((item) => ({
    name: t(`nav.${item.key}`),
    href: item.href,
  }));

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Logo
            text={
              <span className="flex items-baseline gap-2">
                <span>{t('brand.name')}</span>
                <span className="hidden text-xs font-semibold text-gray-500 xl:inline">
                  {t('brand.nameEn')}
                </span>
              </span>
            }
          />
        </div>
        <div className="flex lg:hidden">
          <IconButton
            icon={Bars3Icon}
            label="Open main menu"
            onClick={() => setMobileMenuOpen(true)}
          />
        </div>
        <div className="hidden lg:flex lg:gap-x-12">
          {navItems.map((item) => (
            <NavLink key={item.name} href={item.href}>
              {item.name}
            </NavLink>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
          <button
            type="button"
            onClick={toggle}
            aria-label="Toggle language"
            className="inline-flex items-center rounded-md px-2 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <span className={locale === 'zh' ? 'text-primary' : 'text-gray-400'}>中文</span>
            <span className="mx-1 text-gray-300">/</span>
            <span className={locale === 'en' ? 'text-primary' : 'text-gray-400'}>EN</span>
          </button>
          <Button href="#contact">
            {t('nav.cta')}
          </Button>
        </div>
      </nav>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navigation={navItems}
        siteName={t('brand.name')}
        getStartedConfig={{ text: t('nav.cta'), href: '#contact' }}
      />
    </header>
  );
};

export default Navbar;
