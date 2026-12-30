import signUpLinks from '../theme/Navbar/signUpLinks.json';

// Sign-up target per docs page: the product app URL a sign-up from that page goes to
// (/register/?redirectTo=<target>). signUpLinks.json lists the pages for each target;
// a bare slug is /support/docs/<slug>/, a value that starts with "/" is the full path.
const SIGN_UP_TARGET_BY_PATH = {};
Object.entries(signUpLinks).forEach(([target, pages]) => {
  pages.forEach((page) => {
    SIGN_UP_TARGET_BY_PATH[page.startsWith('/') ? page : `/support/docs/${page}/`] = target;
  });
});

// The page's target, or null for a page that is not listed (it keeps plain /register/).
export function signUpTargetFor(pathname) {
  return SIGN_UP_TARGET_BY_PATH[`${(pathname || '').replace(/\/+$/, '')}/`] || null;
}
