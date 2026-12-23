const P: Record<string, React.ReactNode> = {
  oil: <><path d="M3 9h3l2 2h5l6-3 2 2-7 8H6v-5L3 11z"/><path d="M8 8h5M10.500 8v3"/><path d="M21 14s-1.5 2-1.5 3a1.5 1.5 0 003 0c0-1-1.500-3-1.500-3z"/></>,
  coolant: <><path d="M12 3v10M12 5h3M12 8h3M12 11h3"/><circle cx="12" cy="14" r="2"/><path d="M3 18c1.500-1 3-1 4.500 0s3 1 4.500 0 3-1 4.500 0 3 1 4.500 0M3 21.500c1.500-1 3-1 4.500 0s3 1 4.500 0 3-1 4.500 0 3 1 4.500 0"/></>,
  brakefluid: <><circle cx="12" cy="12" r="6"/><path d="M5 5a10 10 0 000 14M19 5a10 10 0 010 14"/><path d="M12 9s-2 2.500-2 4a2 2 0 004 0c0-1.500-2-4-2-4z"/></>,
  disc: <><circle cx="11" cy="12" r="8"/><circle cx="11" cy="12" r="2.500"/><path d="M11 7v.01M11 17v.01M6 12v.01M16 12v.01"/><path d="M18 6a9 9 0 010 12l2 1a11 11 0 000-14z"/></>,
  pads: <><path d="M4 7c5-3 11-3 16 0l-1.500 7c-4-2-9-2-13 0z"/><path d="M6 17c4-1.500 8-1.500 12 0M12 8v3"/></>,
  wiper: <><path d="M2 10c6-6 14-6 20 0l-6 7a6 6 0 00-8 0z"/><path d="M12 19L17 8"/><circle cx="12" cy="19.500" r="1"/></>,
  battery: <><path d="M3 7h18v12H3zM6 7V5h3v2M15 7V5h3v2"/><path d="M6.500 12h4M13.500 12h4M15.500 10v4"/></>,
  engine: <path d="M7 6h8M11 6v3M5 9h9l3 3h2v-2h2v9h-2v-2h-2v3H9l-3-3H5v-3H3m0-3v6m2-8v7"/>,
  tools: <path d="M14.500 6.500a4 4 0 015-3.500l-2.500 2.500.5 2 2 .5L22 5.500a4 4 0 01-5.500 4.500L8 20a2.100 2.100 0 01-3-3l9.500-8.500zM4 4l3-1 3 5-2 2-5-3zM14 14l6 6-2 1.500-6-6"/>,
  home: <path d="M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10"/>,
  doc: <path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></>,
  euro: <path d="M18 6.500A7 7 0 007 12a7 7 0 0011 5.500M4 10h9M4 14h8"/>,
  phone: <path d="M5 3h4l2 5-2.500 1.500a12 12 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/>,
  heart: <path d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0112 6a4.500 4.500 0 019 2.500C21 14.500 12 20 12 20z"/>,
  mail: <path d="M3 5h18v14H3zM3 6l9 7 9-7"/>,
  chat: <><path d="M4 20l1.400-4.200A8.500 8.500 0 1112 20.500a8.600 8.600 0 01-4-1z"/><path d="M9 8.500c-.500 2.500 4 7 6.500 6.500l.500-1.500-2.500-1-1 1c-1-.500-2-1.500-2.500-2.500l1-1-1-2.500z"/></>,
};

export default function Icon({ name, className = "size-7" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {P[name] ?? P.tools}
    </svg>
  );
}
