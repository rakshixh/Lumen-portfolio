const paths = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" /></>,
  behance: <><path d="M3 7h8a3 3 0 0 1 0 6H3zM3 13h9a3 3 0 0 1 0 6H3zM15 7h6M15 14h6a3 3 0 0 0-6 0Zm0 0v1a3 3 0 0 0 6 1" /></>,
  linkedin: <><rect x="3" y="8" width="4" height="13" /><circle cx="5" cy="4" r="2" /><path d="M11 21V8h4v2a4 4 0 0 1 7 3v8h-4v-7a2 2 0 0 0-4 0v7z" /></>,
  github: <><path d="M9 19c-4 1-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.3c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.7 1 15 3a13.2 13.2 0 0 0-7 0C5.3 1 3.2 1.3 3.2 1.3a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3 3 0 0 0 7 17.5V21" /></>,
  x: <path d="m4 4 16 16M20 4 4 20" />,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  dribbble: <><circle cx="12" cy="12" r="9" /><path d="M8 3.5c5 5 8 11 9 17M3.3 9h17.4M5 18c4-5 9-7 15-6" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7m2.7 6.4a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
};

export default function Icons({ name, className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name] ?? paths.link}
    </svg>
  );
}
