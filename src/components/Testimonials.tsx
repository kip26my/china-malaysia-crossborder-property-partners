import { StarIcon } from '@heroicons/react/20/solid';
import { useLanguage } from '@/lib/i18n';

const Testimonials = () => {
  const { t } = useLanguage();
  const items = t('testimonials.items');

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {t('testimonials.title')}
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.author}
              className="flex flex-col justify-between bg-white p-8 ring-1 ring-gray-200 rounded-2xl"
            >
              <div>
                <div className="flex items-center">
                  {[...Array(5)].map((_, index) => (
                    <StarIcon
                      key={index}
                      className="h-5 w-5 text-yellow-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="mt-8">
                  <div className="text-lg font-semibold text-gray-900">
                    &ldquo;
                  </div>
                  <div className="mt-1 text-base leading-7 text-gray-700">
                    {item.content}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 text-right">
                    &rdquo;
                  </div>
                </div>
                <div className="mt-6 font-semibold text-gray-900">
                  {item.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
