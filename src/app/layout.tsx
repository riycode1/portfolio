import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { ThemeProvider } from 'next-themes';

import '@/app/globals.css';
import { Toaster } from '@/registry/new-york-v4/ui/sonner';

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900'
});
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900'
});

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export const metadata: Metadata = {
    title: 'Riya Mishra - IT Engineer & Data Science Enthusiast',
    description: 'Portfolio of Riya Mishra, a passionate IT Engineer from Kathmandu, Nepal, specializing in Data Science, Python development, and Computer Science education.',
    keywords: 'Riya Mishra, IT Engineer, Data Science, Python, Computer Science, Educator, Kathmandu, Nepal',
    authors: [{ name: 'Riya Mishra' }],
    openGraph: {
        title: 'Riya Mishra - IT Engineer & Data Science Enthusiast',
        description: 'Portfolio showcasing projects in Data Science, Python development, and educational technology.',
        type: 'website',
    }
};

const Layout = ({ children }: Readonly<{ children: ReactNode }>) => {
    return (
        // ? https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-app
        // ? https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
        <html suppressHydrationWarning lang='en'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground overscroll-none antialiased`}>
                <ThemeProvider attribute='class'>
                    {children}
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    );
};

export default Layout;
