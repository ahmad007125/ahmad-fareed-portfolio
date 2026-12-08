import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import WhatsAppButton from "./components/WhatsAppButton"
import { Providers } from "./providers"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Ahmad Fareed | Web Designer, Graphic Designer & Digital Caricature Artist",
  description:
    "Portfolio of Ahmad Fareed — Web Designer & Frontend Developer, Graphic Designer, and Digital Caricature Artist crafting modern websites, brand identities, and custom portrait art.",
  openGraph: {
    title: "Ahmad Fareed | Web Designer, Graphic Designer & Digital Caricature Artist",
    description:
      "Explore web design & Next.js projects, logo & print brand identities, and bespoke 3D, watercolor, and flat digital caricatures by Ahmad Fareed.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Fareed | Web Designer, Graphic Designer & Digital Caricature Artist",
    description:
      "Multidisciplinary creative crafting modern websites, brand identities, and expressive digital caricatures.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <div className="flex-1">{children}</div>
          </div>
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  )
}
