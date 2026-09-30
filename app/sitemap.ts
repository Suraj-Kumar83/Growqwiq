import type { MetadataRoute } from "next";

const baseUrl = "https://growqwiq.com";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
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
}