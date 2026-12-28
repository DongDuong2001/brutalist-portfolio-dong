import { type MetadataRoute } from "next"

import { projects, slugifyProjectTitle } from "@/data/projects"

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://duongphudong2001.vercel.app"

    const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${baseUrl}/projects/${slugifyProjectTitle(project.title)}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
    }))

    return [
        {
            url: `${baseUrl}/`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${baseUrl}/devlog`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/rewind`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/store`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.7,
        },
        ...projectRoutes,
    ]
}
