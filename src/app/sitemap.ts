import { getCaseStudies, getWorkStudies } from "@/data/projects";
import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [projects, work] = await Promise.all([
        getCaseStudies(),
        getWorkStudies(),
    ]);

    return [
        "",
        "/about",
        "/projects",
        "/resume",
        ...projects.map(({ slug }) => `/projects/${slug}`),
        ...work.map(({ slug }) => `/work/${slug}`),
    ].map((path) => ({ url: `${DATA.url}${path}` }));
}
