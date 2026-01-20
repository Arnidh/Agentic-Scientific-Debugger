import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Agentic Scientific Debugger',
    description: 'Research-grade ML experiment analysis and methodological critique',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
