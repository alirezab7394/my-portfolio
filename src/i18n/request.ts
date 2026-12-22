import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';
import { defaultLocale, locales } from '../navigation';

export default getRequestConfig(async ({ requestLocale }) => {
    // Await the requestLocale since it's a Promise in Next.js 15
    const locale = await requestLocale;

    // Use default locale if none provided or invalid
    const finalLocale = locale && (locales as readonly string[]).includes(locale) ? locale : defaultLocale;

    // Validate that the final locale is valid
    if (!(locales as readonly string[]).includes(finalLocale)) notFound();

    return {
        locale: finalLocale,
        messages: (await import(`../../messages/${finalLocale}.json`)).default
    };
});