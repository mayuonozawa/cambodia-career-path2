import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackButtonWrapper } from "@/components/ui/BackButtonWrapper";
import { NavigationTracker } from "@/components/ui/NavigationTracker";

// ① メタデータの設定
export const metadata: Metadata = {
  title: {
    default: "BrightDoorHub | Find Your Scholarship, Choose Your School",
    template: "%s | BrightDoorHub",
  },
  description:
    "Free scholarships, universities, and vocational schools for Cambodian students — all in one place. Find your scholarship and choose your school with BrightDoorHub.",
  keywords: [
    "Cambodia", "scholarships", "universities", "vocational schools",
    "education", "អាហារូបករណ៍", "សាកលវិទ្យាល័យ",
  ],
  openGraph: {
    type: "website",
    siteName: "BrightDoorHub",
    title: "BrightDoorHub | Find Your Scholarship, Choose Your School",
    description: "Free scholarships, universities, and vocational schools for Cambodian students — all in one place.",
  },
};

// ② レイアウトコンポーネント本体
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // 取得したメッセージ（next-intl）
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <NavigationTracker />
      <Header />
      <BackButtonWrapper />
      <main className="flex-1">{children}</main>
      <Footer />
    </NextIntlClientProvider>
  );
}
