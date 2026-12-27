import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function OpalLogo({ className = "" }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="opal-gem-a" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5eead4" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
                <linearGradient id="opal-gem-b" x1="16" y1="18" x2="48" y2="56" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#99f6e4" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0f766e" stopOpacity="0.95" />
                </linearGradient>
            </defs>
            <polygon points="32,4 54,20 46,56 18,56 10,20" fill="url(#opal-gem-a)" />
            <polygon points="32,4 54,20 32,32 10,20" fill="#ffffff" fillOpacity="0.28" />
            <polygon points="32,32 54,20 46,56" fill="#0f172a" fillOpacity="0.22" />
            <polygon points="32,32 10,20 18,56" fill="url(#opal-gem-b)" fillOpacity="0.65" />
            <polygon points="32,32 46,56 18,56" fill="#ffffff" fillOpacity="0.14" />
        </svg>
    );
}

export function baseOptions(): BaseLayoutProps {
    return {
        nav: {
            title: (
                <div className="flex items-center gap-2">
                    <OpalLogo className="h-6 w-6" />
                    <span className="font-semibold tracking-tight">Opal</span>
                </div>
            ),
        },
        links: [
            {
                text: "Documentation",
                url: "/docs",
                active: "nested-url",
            },
            {
                text: "C++ & C",
                url: "/docs/cpp",
            },
            {
                text: "Rust",
                url: "/docs/rust",
            },
            {
                text: "Zig",
                url: "/docs/zig",
            },
            {
                text: "Atlas Engine",
                url: "https://atlasengine.org",
            },
        ],
        githubUrl: "https://github.com/neutralsoftware/opal",
    };
}
