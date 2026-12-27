import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import { Step, Steps } from "fumadocs-ui/components/steps";
import {
    Tab,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import { Mermaid } from "./mermaid";

export function getMDXComponents(components?: MDXComponents) {
    return {
        ...defaultMdxComponents,
        ...components,
        Step,
        Steps,
        Tabs,
        Tab,
        TabsList,
        TabsTrigger,
        TabsContent,
        File,
        Folder,
        Files,
        Accordion,
        Accordions,
        Mermaid,
        TypeTable,
    } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
    type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
