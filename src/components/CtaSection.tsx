import { useLanguage } from '@/lib/i18n';

const CtaSection = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-primary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t('cta.title')}
          </h2>
          <div className="mt-10 flex items-center justify-center">
            <a
              href="#contact"
              className="rounded-md bg-white px-4 py-3 text-base font-semibold text-primary shadow-sm hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t('cta.button')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaSection;
