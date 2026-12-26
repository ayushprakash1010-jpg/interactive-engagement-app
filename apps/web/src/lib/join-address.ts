import { SITE_URL } from './site';

/**
 * The address participants type to reach the code box. Always show it in
 * lowercase: the path is case-sensitive, so /JOIN is a 404.
 */
export const JOIN_ADDRESS = `${new URL(SITE_URL).host}/join`;
