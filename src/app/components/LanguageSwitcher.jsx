'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get current locale from pathname (e.g. /en/about or /ar/about)
  const currentLocale = pathname.split('/')[1];

  // List of locales — you can hardcode ['en','ar'] or get from config
  const locales = ['en', 'ar'];

  function changeLanguage(newLocale) {
    // Replace locale part in the pathname
    const newPathname = pathname.replace(`/${currentLocale}`, `/${newLocale}`);

    router.push(newPathname + (searchParams.toString() ? '?' + searchParams.toString() : ''));
  }

  return (
    <div className="space-x-2 text-white">
      {locales.map((loc) => (
        <button
          key={loc}
          onClick={() => changeLanguage(loc)}
          style={{
            textDecoration: loc === currentLocale ? 'underline' : 'none',
            fontWeight: loc === currentLocale ? 'bold' : 'normal',
          }}
        >
          {loc.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
