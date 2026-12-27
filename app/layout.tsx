import { RootProvider } from "fumadocs-ui/provider/next";
import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";
import "./global.css";

const geist = Geist({
    subsets: ["latin"],
    variable: "--font-geist",
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://opal.atlasengine.org"),
    title: {
        default: "Opal — Unified Graphics Abstraction",
        template: "%s — Opal Documentation",
    },
    description:
        "Documentation for Opal C++20, the Opal C ABI, Opal Rust, and Opal Zig across Metal, Vulkan, and OpenGL.",
    applicationName: "Opal Documentation",
    authors: [
        {
            name: "Neutral Software",
            url: "https://github.com/neutralsoftware",
        },
    ],
    creator: "Neutral Software",
    publisher: "Neutral Software",
    openGraph: {
        title: "Opal — Unified Graphics Abstraction",
        description:
            "One rendering API across Metal, Vulkan, and OpenGL for C++, C, Rust, and Zig.",
        siteName: "Opal Documentation",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Opal — Unified Graphics Abstraction",
        description:
            "One rendering API across Metal, Vulkan, and OpenGL for C++, C, Rust, and Zig.",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            className={`${geist.variable} ${geistMono.variable}`}
            suppressHydrationWarning
        >
            <body className="flex min-h-screen flex-col font-sans">
                <RootProvider>{children}</RootProvider>
            </body>
        </html>
    );
}
