// Shared shapes passed between data and components.

// A link as data: the Link component extends it, lists of links (contacts, signs) use it as is.
export interface LinkItem {
  href: string;
  label: string;
  // unset: Link opens external (http/https) URLs in a new tab
  newTab?: boolean;
}
