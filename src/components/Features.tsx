import { CogIcon, DevicePhoneMobileIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '@/lib/i18n';

const icons = [CogIcon, DevicePhoneMobileIcon, RocketLaunchIcon];

const Features = () => {
  const { t } = useLanguage();
  const items = t('features.items');

  return (
    <div className="py-12 sm:py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('features.title')}
          </h2>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {items.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div key={item.title} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <Icon className="h-5 w-5 flex-none text-primary" aria-hidden="true" />
                    {item.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{item.description}</p>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Features;
