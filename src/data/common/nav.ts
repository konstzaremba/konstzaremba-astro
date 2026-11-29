import type { LinkItem } from '@/types';

// Main navigation: the scene signs and the header.
// On the home page the section anchors stay relative (#about); elsewhere they lead back to the home page (/#about).
// "work" points at the Work section on the home page, so the lantern's scroll spy has a board to light
// for every screen; on other pages it leads to the full /work/ list.
export function getNav(pathname: string): LinkItem[] {
  const home = pathname === '/';
  const base = home ? '' : '/';

  return [
    { href: `${base}#about`, label: 'about' },
    { href: home ? '#work' : '/work/', label: 'work' },
    { href: `${base}#contacts`, label: 'contact' },
  ];
}
