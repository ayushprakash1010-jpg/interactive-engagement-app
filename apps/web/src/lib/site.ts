/** Public address of the marketing site, used for canonical and share links. */
export const SITE_URL = 'https://questliv.com';

/**
 * Where "Contact sales" goes. This is the address already published on the
 * privacy and terms pages: questliv.com has no mail server yet, so an address
 * on that domain would bounce. Change it here once a mailbox exists.
 */
export const SALES_EMAIL = 'questliv.support@gmail.com';

export const SALES_HREF = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent('Pulse Enterprise enquiry')}`;

export const SIGNUP_HREF = '/api/auth/signup?returnTo=/dashboard';
