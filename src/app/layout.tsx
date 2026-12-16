import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NEXUS IT — Operations', description: 'Enterprise IT operations management' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
