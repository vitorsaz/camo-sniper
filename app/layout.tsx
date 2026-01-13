import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'CAMO SNIPER',
    description: 'One shot. One kill~ | AI-powered memecoin sniper bot on Solana',
    keywords: ['solana', 'memecoin', 'trading', 'bot', 'ai', 'pump.fun', 'sniper', 'camo'],
    openGraph: {
        title: 'CAMO SNIPER',
        description: 'One shot. One kill~ | AI-powered memecoin sniper bot on Solana',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'CAMO SNIPER',
        description: 'One shot. One kill~ | AI-powered memecoin sniper bot on Solana',
    },
    icons: {
        icon: '/logo.png',
        apple: '/logo.png',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/logo.png" type="image/png" />
            </head>
            <body className="min-h-screen bg-battlefield">
                {children}
            </body>
        </html>
    );
}
