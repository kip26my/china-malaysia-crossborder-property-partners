import { useLanguage } from '@/lib/i18n';

const CaseStudies = () => {
  const { t } = useLanguage();
  const items = t('cases.items');

  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('cases.title')}
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col items-start rounded-2xl bg-white p-8 ring-1 ring-gray-900/10"
            >
              <div className="max-w-xl">
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
