import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog-data";

const baseUrl = "https://growqwiq.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();

    const blogEntries: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/blog`,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        ...posts.map((post) => ({
            url: `${baseUrl}/blog/${post.slug}`,
            lastModified: new Date(post.updatedAt || post.publishedAt),
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
    ];

    const staticEntries: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/`,
            changeFrequency: "monthly",
            priority: 1,
        },

        {
            url: `${baseUrl}/about`,
            changeFrequency: "monthly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/work`,
            changeFrequency: "monthly",
            priority: 0.9,
        },

        {
            url: `${baseUrl}/contact`,
            changeFrequency: "monthly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/audit`,
            changeFrequency: "monthly",
            priority: 0.7,
        },

        {
            url: `${baseUrl}/services/website-design-development`,
            changeFrequency: "monthly",
            priority: 0.9,
        },

        {
            url: `${baseUrl}/services/website-maintenance`,
            changeFrequency: "monthly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/services/seo`,
            changeFrequency: "monthly",
            priority: 0.9,
        },

        {
            url: `${baseUrl}/services/social-media-management`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/privacy-policy`,
            changeFrequency: "yearly",
            priority: 0.4,
        },

        {
            url: `${baseUrl}/terms`,
            changeFrequency: "yearly",
            priority: 0.4,
        },
    ];

    return [...staticEntries, ...blogEntries];
}