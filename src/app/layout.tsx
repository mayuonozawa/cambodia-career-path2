import Script from "next/script";
import { getLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale} dir="ltr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#3b82f6" />
        {/* アイコンは src/app/favicon.ico・icon.png・apple-icon.png から Next.js が自動で
            <link rel="icon"> を出す（URLに「?favicon.xxxx」の印が付くので、画像を
            差し替えるとブラウザも新しいものを取りに行く）。ここで "/favicon.ico" を
            直接書くと、ブラウザが覚えている古いアイコンが使われ続けるので書かない。 */}
      </head>
      <body className="flex min-h-screen flex-col bg-background font-sans antialiased">
        {children}
        <Analytics />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-R95RXEFDYX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-R95RXEFDYX');
          `}
        </Script>
      </body>
    </html>
  );
}
