import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ujwal Venkatesh - Full-Stack Developer & AI Engineer",
  description: "Portfolio of Ujwal Venkatesh - Full-Stack Developer and AI Engineer specializing in building intelligent solutions. Explore projects like Prashne.ai, Expenzoid, and AI Form Builder.",
  keywords: [
    "Ujwal Venkatesh",
    "Full-Stack Developer",
    "AI Engineer",
    "React Developer",
    "Next.js",
    "Python",
    "Machine Learning",
    "Portfolio",
    "Web Developer",
    "AI Projects",
    "Prashne.ai",
    "Expenzoid"
  ],
  authors: [{ name: "Ujwal Venkatesh" }],
  creator: "Ujwal Venkatesh",
  publisher: "Ujwal Venkatesh",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ujwal-dev.vercel.app'), // Replace with your actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ujwal-dev.vercel.app', // Replace with your actual domain
    title: 'Ujwal Venkatesh - Full-Stack Developer & AI Engineer',
    description: 'Portfolio of Ujwal Venkatesh - Full-Stack Developer and AI Engineer building intelligent solutions with modern technologies.',
    siteName: 'Ujwal Venkatesh Portfolio',
    images: [
      {
        url: '/og-image.png', // You can create an OG image later
        width: 1200,
        height: 630,
        alt: 'Ujwal Venkatesh - Full-Stack Developer & AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ujwal Venkatesh - Full-Stack Developer & AI Engineer',
    description: 'Portfolio of Ujwal Venkatesh - Full-Stack Developer and AI Engineer building intelligent solutions.',
    creator: '@ujwal200',
    images: ['/og-image.png'], // Same as OG image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // You can add Google Search Console verification here later
    // google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#06b6d4" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}