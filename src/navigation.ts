import { createNavigation } from 'next-intl/navigation';

// Farsi is temporarily disabled. Restore 'fa' in this list to re-enable it.
export const locales = ['en'] as const;
export const defaultLocale = 'en';

export const { Link, redirect, usePathname, useRouter } = createNavigation({
    locales
}); 