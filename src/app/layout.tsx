import { GrainCanvas } from "@/components/grain-canvas";
import { LoadingScreen } from "@/components/loading-screen";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(DATA.url),
    title: {
        default: `${DATA.name} — ${DATA.description}`,
        template: `%s | ${DATA.name}`,
    },
    description: DATA.description,
    // "./" resolves to the path of whichever page inherits it.
    alternates: { canonical: "./" },
    openGraph: {
        title: DATA.name,
        description: DATA.description,
        url: "./",
        siteName: DATA.name,
        locale: "en_US",
        type: "website",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    twitter: {
        title: DATA.name,
        card: "summary_large_image",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={cn(
                    "min-h-screen bg-background font-sans antialiased",
                    GeistSans.variable,
                    GeistMono.variable
                )}
            >
                <ThemeProvider attribute="class" defaultTheme="dark">
                    <TooltipProvider delayDuration={0}>
                        <GrainCanvas />
                        <a
                            href="#main"
                            className="sr-only rounded-md px-3 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:text-background"
                        >
                            Skip to content
                        </a>
                        <SiteNav />
                        <div className="relative z-10 flex min-h-screen flex-col">
                            <div className="flex-1 px-6 pb-12 pt-12 sm:pb-24 sm:pt-28">
                                <PageTransition>{children}</PageTransition>
                            </div>
                            <SiteFooter />
                        </div>
                        <LoadingScreen />
                    </TooltipProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
