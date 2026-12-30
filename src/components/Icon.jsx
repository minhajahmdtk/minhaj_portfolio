const paths = {
  education: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7" /></>,
  workspace: <><rect x="9" y="3" width="13" height="11" rx="1" /><path d="M15 14v5m-4 0h9M2 21v-3a4 4 0 0 1 8 0v3" /><circle cx="6" cy="10" r="3" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  phone: <path d="m5 3 4 1 1 5-3 2a14 14 0 0 0 6 6l2-3 5 1 1 4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
};

export default function Icon({ name, className = "" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  );
}
