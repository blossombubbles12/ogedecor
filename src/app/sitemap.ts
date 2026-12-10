import { MetadataRoute } from 'next'
import { getProjects, getShopProducts } from '@/app/actions'

export const dynamic = 'force-dynamic'
const baseUrl = 'https://ogedecor.com'

function sitemapImages(media: { type: string; url: string }[]) {
    return media.flatMap(({ type, url }) => {
        if (type !== 'image' || !url) return []
        try {
            const image = new URL(url, baseUrl)
            return ['https:', 'http:'].includes(image.protocol) ? [image.href] : []
        } catch {
            return []
        }
    })
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [projects, products] = await Promise.all([getProjects(), getShopProducts()])

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        {
            url: `${baseUrl}/projects`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/shop`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.6,
        },
        ...projects.map((project) => ({
            url: `${baseUrl}/projects/${project.slug}`,
            lastModified: project.updatedAt,
            images: sitemapImages(project.media),
        })),
        ...products.map((product) => ({
            url: `${baseUrl}/shop/${product.slug}`,
            images: sitemapImages(product.gallery),
        })),
    ]
}
