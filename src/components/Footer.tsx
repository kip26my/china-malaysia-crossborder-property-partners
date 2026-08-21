import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <Link href="/" className="text-2xl font-bold text-white">
              {t('brand.name')}
            </Link>
            <p className="text-sm leading-6 text-white">
              {t('footer.description')}
            </p>
          </div>

          <div id="contact" className="mt-16 scroll-mt-24 xl:mt-0">
            <h3 className="text-sm font-semibold leading-6 text-white">
              {t('footer.contact.title')}
            </h3>
            <p className="mt-6 text-sm leading-6 text-white">
              {t('footer.contact.info')}
            </p>
          </div>

          <div className="mt-16 xl:mt-0">
            <h3 className="text-sm font-semibold leading-6 text-white">
              {t('footer.companyTitle')}
            </h3>
            <ul role="list" className="mt-6 space-y-4 list-none">
              <li>
                <Link href="/about" className="text-sm leading-6 text-white hover:text-white">
                  {t('footer.companyAbout')}
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-sm leading-6 text-white hover:text-white">
                  {t('footer.companyCareers')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm leading-6 text-white hover:text-white">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-white">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
