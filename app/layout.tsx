import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Poppins, Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: '--font-poppins',
});

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

export const viewport: Viewport = {
  themeColor: '#FAFAF8',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://vervenovatech.com'),
  title: {
    default: 'Verve Nova Technologies | Best Software Development Company in Noida & Delhi NCR',
    template: '%s | Verve Nova Technologies'
  },
  description: 'Verve Nova Technologies is a leading custom software development company in Noida & Delhi NCR. We build scalable web platforms, iOS & Android mobile apps, agentic AI solutions, and enterprise cloud systems for startups and global enterprises.',
  keywords: [
    // Primary keywords (High intent)
    'Software Development Company',
    'Best Software Development Company',
    'Software Development Agency',
    'Custom Software Development Company',
    'Software Development Services',
    'IT Solutions Company',
    'Software Development Firm',
    'Software Development Partner',
    'Professional Software Developers',
    // Location-based keywords (Noida & Delhi NCR focus)
    'Software Development Company in Noida',
    'Software Development Company in Delhi NCR',
    'IT Company in Noida',
    'Web Development Company in Noida',
    'App Development Company in Noida',
    'AI Development Company in Delhi NCR',
    'Software Company Near Me',
    // Website Development keywords
    'Website Development Company',
    'Web Development Agency',
    'Custom Website Development Services',
    'Full Stack Development Company',
    'E-commerce Website Development Company',
    'Business Website Development',
    'React JS Development Company',
    'Next.js Development Company',
    'MERN Stack Development Company',
    // Mobile App Development keywords
    'Mobile App Development Company',
    'Android App Development Company',
    'iOS App Development Company',
    'Custom Mobile App Development',
    'Cross Platform App Development',
    'Flutter App Development Company',
    'React Native Development Company',
    // AI & Data Science keywords
    'AI Development Company',
    'Artificial Intelligence Development Services',
    'AI Automation Agency',
    'Agentic AI Development Company',
    'AI Chatbot Development Company',
    'Machine Learning Development Company',
    'Data Science Consulting Company',
    'AI Integration Services',
    'Generative AI Development Company',
    // Buyer-intent keywords
    'Hire Software Development Company',
    'Software Development Company for Startups',
    'Affordable Software Development Company',
    'Custom Software Developers for Hire',
    'Outsource Software Development',
    'Software Development Company for Small Business',
    'Best IT Company for Business Solutions',
    'Software Development Cost',
    'Custom Software Development Quote',
    // Actual search queries
    'Best software development company for startups',
    'Looking for a company to develop my business website',
    'Affordable custom software development services',
    'Hire an AI development agency',
    'Mobile app development company near me',
    'Need a team to build SaaS product',
    'Verve Nova Technologies',
    'VNT Global'
  ],
  authors: [{ name: 'VNT - Verve Nova Tech' }],
  creator: 'VNT - Verve Nova Tech',
  publisher: 'VNT - Verve Nova Tech',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/vnt-logo.png', sizes: '1024x1024', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icon-192x192.png',
  },
  manifest: '/manifest.webmanifest',
  alternates: {
    canonical: 'https://vervenovatech.com',
    types: {
      'application/rss+xml': [
        { url: 'https://vervenovatech.com/feed.xml', title: 'Verve Nova Technologies Engineering RSS' },
      ],
      'text/plain': [
        { url: 'https://vervenovatech.com/llms.txt', title: 'Verve Nova LLMs Context' },
      ],
    },
  },
  openGraph: {
    title: 'Verve Nova Technologies | Best Software Development Company in Noida & Delhi NCR',
    description: 'Verve Nova Technologies engineers custom enterprise software, mobile apps, agentic AI platforms, and cloud systems for modern businesses worldwide.',
    url: 'https://vervenovatech.com',
    siteName: 'Verve Nova Technologies',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Verve Nova Technologies - Software Development Company in Noida & Delhi NCR',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Verve Nova Technologies | Best Software Development Company in Noida & Delhi NCR',
    description: 'Custom software development, mobile apps, agentic AI platforms, and cloud systems in Noida & Delhi NCR.',
    creator: '@vervenova',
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
    google: 'GfKcs2U6i040Xdk3gc6yBf27eDH2FyIyiqlP4GxQgYE',
    other: {
      'msvalidate.01': '2293EAFBD62BF16BB3C9FA2E39CB0565',
    },
  },
}

import { Providers } from '@/components/providers'
import { SocialSidebar } from '@/components/social-sidebar';
import { MaintenanceGuard } from '@/components/maintenance-guard';
import { AmbientProvider } from '@/components/ambient-context';
import { NiceCrateChrome } from '@/components/nicecrate-chrome';
import { RedesignNotice } from '@/components/redesign-notice';
import { Preloader } from '@/components/preloader';
import { SmoothScroll } from '@/components/smooth-scroll';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${geistSans.variable} ${geistMono.variable} light`}>
      <body className="font-sans antialiased bg-[#E5E5E3] text-[#0A0A0C] selection:bg-[#0070F3] selection:text-white">
        <Providers>
          <AmbientProvider>
            <SmoothScroll />
            <Preloader />
            <MaintenanceGuard>
              {children}
            </MaintenanceGuard>
            <SocialSidebar />
            <NiceCrateChrome />
            <RedesignNotice />
          </AmbientProvider>
        </Providers>
        <Analytics />
        <Script
          id="json-ld-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://vervenovatech.com/#organization",
                "name": "Verve Nova Technologies",
                "alternateName": ["VNT", "VNT Global", "Verve Nova Tech"],
                "legalName": "Verve Nova Technologies",
                "identifier": "UDYAM-UP-10-0047070",
                "taxID": "UDYAM-UP-10-0047070",
                "url": "https://vervenovatech.com",
                "logo": "https://vervenovatech.com/vnt-logo.png",
                "foundingDate": "2024",
                "founders": [
                  {
                    "@type": "Person",
                    "name": "Puneet Kushwaha",
                    "jobTitle": "Founder & CEO / Principal Systems Architect",
                    "sameAs": "https://vervenovatech.com/about"
                  }
                ],
                "sameAs": [
                  "https://cx.vervenovatech.com",
                  "https://www.linkedin.com/company/verve-nova/",
                  "https://www.linkedin.com/company/verve-nova-cx/",
                  "https://www.outsourceaccelerator.com/company/verve-nova-cx-verve-nova-technologies/",
                  "https://techbehemoths.com/company/verve-nova-technologies-vnt",
                  "https://x.com/vervenova",
                  "https://www.instagram.com/vntech_global",
                  "https://www.instagram.com/vntech_india",
                  "https://www.instagram.com/vntech_lucknow",
                  "https://www.facebook.com/share/1CboBbz1bF/",
                  "https://play.google.com/store/apps/details?id=com.sahil.servicehub"
                ],
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Noida",
                  "addressRegion": "Uttar Pradesh",
                  "addressCountry": "IN"
                },
                "location": [
                  {
                    "@type": "Place",
                    "name": "Verve Nova Technologies - Noida, Delhi NCR",
                    "address": {
                      "@type": "PostalAddress",
                      "addressLocality": "Noida",
                      "addressRegion": "Uttar Pradesh",
                      "addressCountry": "IN"
                    },
                    "geo": {
                      "@type": "GeoCoordinates",
                      "latitude": 28.6280,
                      "longitude": 77.3649
                    }
                  }
                ],
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "telephone": "+91-7380663685",
                    "email": "contact@vervenovatech.com",
                    "contactType": "customer service",
                    "areaServed": ["IN", "US", "GB", "AE", "Global"],
                    "availableLanguage": ["en", "Hindi"]
                  },
                  {
                    "@type": "ContactPoint",
                    "telephone": "+91-7380663685",
                    "email": "contact@vervenovatech.com",
                    "contactType": "sales",
                    "areaServed": ["Noida", "Delhi NCR", "IN", "Global"],
                    "availableLanguage": ["en", "Hindi"]
                  }
                ],
                "areaServed": [
                  "Noida",
                  "Delhi NCR",
                  "Greater Noida",
                  "Gurgaon",
                  "Ghaziabad",
                  "Lucknow",
                  "India",
                  "United States",
                  "United Kingdom",
                  "United Arab Emirates",
                  "Global"
                ],
                "knowsAbout": [
                  "Software Development Company",
                  "Custom Software Development",
                  "Website Development Services",
                  "Mobile App Development",
                  "Agentic AI Development",
                  "AI Automation Agency",
                  "Machine Learning Solutions",
                  "React JS & Next.js Development",
                  "MERN Stack Development",
                  "Flutter & React Native App Development",
                  "Cloud Infrastructure Architecture",
                  "Enterprise ERP & CRM Systems"
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "name": "Verve Nova Technologies",
                "alternateName": "VNT Global",
                "url": "https://vervenovatech.com",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": "https://vervenovatech.com/blog?q={search_term_string}",
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "name": "Verve Nova Technologies - Software Development Company in Noida",
                "alternateName": "VNT Global Noida",
                "image": "https://vervenovatech.com/vnt-logo.png",
                "url": "https://vervenovatech.com",
                "telephone": "+91-7380663685",
                "email": "contact@vervenovatech.com",
                "priceRange": "$",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Noida",
                  "addressRegion": "Uttar Pradesh",
                  "addressCountry": "IN"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 28.6280,
                  "longitude": 77.3649
                },
                "areaServed": [
                  "Noida",
                  "Delhi NCR",
                  "Greater Noida",
                  "Gurgaon",
                  "Ghaziabad",
                  "Lucknow",
                  "India",
                  "Global"
                ],
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.9",
                  "reviewCount": "52",
                  "bestRating": "5",
                  "worstRating": "1"
                },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  "opens": "09:30",
                  "closes": "19:00"
                },
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Custom Software & Technology Services",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Custom Software Development",
                        "description": "Enterprise-scale custom software development, distributed microservices, and SaaS engineering."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Website Development Services",
                        "description": "Next.js, React, MERN stack, and high-performance business website development."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Mobile App Development",
                        "description": "Android, iOS, Flutter, and React Native mobile application development."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "AI Development & Agentic Automation",
                        "description": "AI chatbots, autonomous AI agents, machine learning, and business process automation."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Cloud Infrastructure & DevOps",
                        "description": "AWS, GCP, Kubernetes orchestration, CI/CD pipelines, and high-availability architecture."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Customer Support & CX Operations (BPO)",
                        "description": "Omnichannel WhatsApp Business, Email, Live Chat, Voice & D2C order/returns support pods across 7 days."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Tier-1 & Tier-2 Technical Support",
                        "description": "Engineering-backed SaaS onboarding, Zendesk/Intercom helpdesk ops, API/webhook & theme debugging."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Zero-Trust Cybersecurity & VAPT",
                        "description": "OWASP Top 10 hardening, vulnerability assessments, penetration testing, and RBAC security audits."
                      }
                    }
                  ]
                }
              }
            ])
          }}
        />
        {/* Google Analytics Tag */}
        <Script
          id="gtag-base"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent('14965936414')}`}
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '14965936414', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </body>
    </html>
  )
}
