import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '../../i18n/routing';
import "../../app/globals.css";
import { ThemeProvider } from '@/components/providers';
import Navbar from '@/components/layout/Navbar';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // 1. Esperamos a que los params se resuelvan
  const { locale } = await params;

  // 2. Validamos que el idioma sea válido ('es' o 'en')
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // 3. Obtenemos los mensajes del servidor 
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="antialiased bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="pt-16">
              {children}
            </main>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata = {
  title: "Mi Portafolio",
  description: "Portafolio profesional desarrollado con Next.js",
};