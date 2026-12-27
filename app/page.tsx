import Link from "next/link";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import {
    ArrowRight,
    ArrowUpRight,
    Box,
    Cpu,
    Layers,
    Terminal,
    Zap,
} from "lucide-react";
import { baseOptions, OpalLogo } from "@/lib/layout.shared";

const bindings = [
    {
        id: "cpp",
        label: "Opal C++20 & C ABI",
        version: "v1.0.0",
        repo: "neutralsoftware/opal",
        repoUrl: "https://github.com/neutralsoftware/opal",
        description:
            "The native static C++20 library (Opal::Opal) plus the 210-function C99 shared ABI (Opal::C). Includes CMake, FetchContent, Windows SDK installer, compute, ray tracing, and reconstruction helpers.",
        href: "/docs/cpp",
        secondaryHref: "/docs/cpp/c-abi",
        secondaryLabel: "C ABI manual",
        install: "find_package(Opal CONFIG REQUIRED)",
        badge: "Core",
    },
    {
        id: "rust",
        label: "Opal Rust",
        version: "opal-rust v0.2.0",
        repo: "neutralsoftware/opal-rust",
        repoUrl: "https://github.com/neutralsoftware/opal-rust",
        description:
            "Safe, RAII Rust bindings with headless and windowed devices, RGBA8 texture readback, indexed meshes, compute pipelines, ray tracing, and an optional raw ABI feature.",
        href: "/docs/rust",
        secondaryHref: "/docs/rust/api-reference",
        secondaryLabel: "API reference",
        install: "cargo add opal-rust",
        badge: "Rust 1.82+",
    },
    {
        id: "zig",
        label: "Opal Zig",
        version: "opal-zig v0.2.2",
        repo: "neutralsoftware/opal-zig",
        repoUrl: "https://github.com/neutralsoftware/opal-zig",
        description:
            "Idiomatic Zig bindings wrapping all 210 C ABI functions with automatic CMake builds in the Zig cache, a bundled SDL3 module, zero C headers at app build time, and reconstruction helpers.",
        href: "/docs/zig",
        secondaryHref: "/docs/zig/api-reference",
        secondaryLabel: "API reference",
        install: "zig fetch --save=opal git+https://github.com/neutralsoftware/opal-zig.git#main",
        badge: "Zig 0.17.1",
    },
];

const backends = [
    {
        name: "Metal",
        platforms: "macOS · Apple Silicon",
        shader: "MSL 4.0",
        details:
            "Native Metal, MetalFX, Cocoa, and QuartzCore integration with compute ray queries and optional spatial upscaling.",
    },
    {
        name: "Vulkan",
        platforms: "Windows · Linux",
        shader: "Slang → SPIR-V",
        details:
            "Vulkan 1.3 with SPIRV-Cross reflection, hardware ray-tracing pipelines, and optional DLSS, DLAA, FSR2, and OptiX support.",
    },
    {
        name: "OpenGL",
        platforms: "Desktop fallback",
        shader: "GLSL 4.1 Core",
        details:
            "Bundled GLAD loader for classic rasterization workflows across desktop platforms without compute dispatch.",
    },
];

const snippets = [
    {
        title: "C++20",
        lang: "cpp",
        code: `auto context = opal::Context::create();
context->makeWindow(960, 540, "Opal");
auto device = opal::Device::acquire(context);
auto commands = device->acquireCommandBuffer();
commands->start();
commands->beginPass(pass);
commands->endPass();
commands->commit();`,
    },
    {
        title: "Rust",
        lang: "rust",
        code: `let device = Device::headless()?;
let mut target = device.render_texture(32, 32)?;
target.clear([1.0, 0.0, 1.0, 1.0])?;
let pixels = target.read_rgba8()?;
assert_eq!(pixels[0], [255, 0, 255, 255]);`,
    },
    {
        title: "Zig",
        lang: "zig",
        code: `const context = try opal.Context.init();
defer context.deinit();
try context.makeWindow(960, 540, "Opal");
const device = try context.acquireDevice();
defer device.deinit();
try commands.beginClearPass(pass, .{ 0.04, 0.06, 0.1, 1.0 });`,
    },
];

export default function HomePage() {
    return (
        <HomeLayout {...baseOptions()}>
            <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
                <section className="flex flex-col items-center text-center">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-fd-border bg-fd-card shadow-sm">
                        <OpalLogo className="h-10 w-10" />
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3.5 py-1.5 font-mono text-xs text-fd-muted-foreground">
                        <span className="h-2 w-2 rounded-full bg-fd-primary" />
                        Opal 1.0 · Metal · Vulkan · OpenGL
                    </div>
                    <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
                        Welcome to <span className="opal-gradient-text">Opal.</span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg font-medium text-fd-foreground sm:text-xl">
                        One rendering API. Three backends. Three languages.
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fd-muted-foreground sm:text-base">
                        Opal is Neutral Software&apos;s unified graphics abstraction
                        powering Atlas Engine and ready to drop into standalone C++,
                        C, Rust, and Zig applications.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/docs"
                            className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
                        >
                            Read the Docs
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="#bindings"
                            className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
                        >
                            Pick a Binding
                        </a>
                        <a
                            href="https://github.com/neutralsoftware/opal"
                            className="inline-flex items-center gap-2 rounded-lg border border-fd-border px-5 py-2.5 text-sm font-medium text-fd-muted-foreground transition hover:text-fd-foreground"
                        >
                            GitHub
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </section>

                <section id="bindings" className="mt-24 scroll-mt-24">
                    <div className="mb-8 flex flex-col gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-fd-primary">
                            Choose your binding
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Same GPU model. Native ergonomics.
                        </h2>
                    </div>
                    <div className="grid gap-5 lg:grid-cols-3">
                        {bindings.map((item) => (
                            <article
                                key={item.id}
                                className="flex flex-col rounded-2xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-primary/50"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-xs text-fd-primary">
                                        {item.version}
                                    </span>
                                    <span className="rounded-full border border-fd-border px-2.5 py-0.5 text-[11px] text-fd-muted-foreground">
                                        {item.badge}
                                    </span>
                                </div>
                                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                                    {item.label}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
                                    {item.description}
                                </p>
                                <div className="mt-5 overflow-x-auto rounded-lg border border-fd-border bg-fd-background px-3 py-2 font-mono text-xs text-fd-foreground">
                                    {item.install}
                                </div>
                                <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 text-sm font-medium">
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center gap-1.5 text-fd-primary hover:underline"
                                    >
                                        Get started
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                    <Link
                                        href={item.secondaryHref}
                                        className="text-fd-muted-foreground hover:text-fd-foreground hover:underline"
                                    >
                                        {item.secondaryLabel}
                                    </Link>
                                    <a
                                        href={item.repoUrl}
                                        className="ml-auto inline-flex items-center gap-1 text-xs text-fd-muted-foreground hover:text-fd-foreground"
                                    >
                                        Repo
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="mt-20">
                    <div className="mb-8 flex flex-col gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-fd-primary">
                            Backends
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Built for modern graphics APIs.
                        </h2>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {backends.map((backend, index) => {
                            const Icon =
                                index === 0 ? Layers : index === 1 ? Cpu : Box;
                            return (
                                <article
                                    key={backend.name}
                                    className="rounded-2xl border border-fd-border bg-fd-card p-6"
                                >
                                    <Icon className="h-5 w-5 text-fd-primary" />
                                    <h3 className="mt-4 text-lg font-semibold">
                                        {backend.name}
                                    </h3>
                                    <p className="mt-1 font-mono text-xs text-fd-muted-foreground">
                                        {backend.platforms} · {backend.shader}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
                                        {backend.details}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="mt-20">
                    <div className="mb-8 flex flex-col gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-fd-primary">
                            First frame
                        </span>
                        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Clear to work in every language.
                        </h2>
                    </div>
                    <div className="grid gap-5 lg:grid-cols-3">
                        {snippets.map((snippet) => (
                            <div
                                key={snippet.title}
                                className="overflow-hidden rounded-2xl border border-fd-border bg-fd-card"
                            >
                                <div className="flex items-center justify-between border-b border-fd-border px-4 py-2.5">
                                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium">
                                        {snippet.lang === "cpp" ? (
                                            <Zap className="h-3.5 w-3.5 text-fd-primary" />
                                        ) : (
                                            <Terminal className="h-3.5 w-3.5 text-fd-primary" />
                                        )}
                                        {snippet.title}
                                    </span>
                                    <span className="font-mono text-[11px] text-fd-muted-foreground">
                                        {snippet.lang}
                                    </span>
                                </div>
                                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-fd-foreground">
                                    <code>{snippet.code}</code>
                                </pre>
                            </div>
                        ))}
                    </div>
                </section>

                <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-fd-border pt-8 text-sm text-fd-muted-foreground">
                    <span>© {new Date().getFullYear()} Neutral Software · MIT License</span>
                    <div className="flex flex-wrap gap-5">
                        <a
                            href="https://atlasengine.org"
                            className="hover:text-fd-foreground"
                        >
                            Atlas Engine
                        </a>
                        <a
                            href="https://docs.atlasengine.org"
                            className="hover:text-fd-foreground"
                        >
                            Atlas Docs
                        </a>
                        <a
                            href="https://github.com/neutralsoftware/opal"
                            className="hover:text-fd-foreground"
                        >
                            opal
                        </a>
                        <a
                            href="https://github.com/neutralsoftware/opal-rust"
                            className="hover:text-fd-foreground"
                        >
                            opal-rust
                        </a>
                        <a
                            href="https://github.com/neutralsoftware/opal-zig"
                            className="hover:text-fd-foreground"
                        >
                            opal-zig
                        </a>
                    </div>
                </footer>
            </main>
        </HomeLayout>
    );
}
